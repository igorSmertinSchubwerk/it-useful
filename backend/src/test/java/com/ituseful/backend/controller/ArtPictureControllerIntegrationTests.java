package com.ituseful.backend.controller;

import com.jayway.jsonpath.JsonPath;
import com.ituseful.backend.support.PostgresTestConfiguration;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.nio.file.Path;
import java.util.List;
import java.util.UUID;

import static org.hamcrest.Matchers.matchesPattern;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@Import(PostgresTestConfiguration.class)
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
class ArtPictureControllerIntegrationTests {

	private static final byte[] PNG = {
			(byte) 0x89, 'P', 'N', 'G', 0x0D, 0x0A, 0x1A, 0x0A
	};

	@TempDir
	static Path storageDirectory;

	private final MockMvc mockMvc;

	@Autowired
	ArtPictureControllerIntegrationTests(MockMvc mockMvc) {
		this.mockMvc = mockMvc;
	}

	@DynamicPropertySource
	static void storageProperties(DynamicPropertyRegistry registry) {
		registry.add("app.storage.directory", () -> storageDirectory.toString());
	}

	@Test
	void supportsTheCompleteCrudFlow() throws Exception {
		String image = storedImage();
		String created = mockMvc.perform(post("/api/art-pictures")
					.contentType(MediaType.APPLICATION_JSON)
					.content(picture("Mona Lisa", "Leonardo", "  c. 1503  ", image, "Oil on **poplar**")))
				.andExpect(status().isCreated())
				.andExpect(header().string("Location", matchesPattern(".*/api/art-pictures/[0-9a-f-]+")))
				.andExpect(jsonPath("$.year").value("c. 1503"))
				.andExpect(jsonPath("$.imageName").value(image))
				.andExpect(jsonPath("$.translations.length()").value(3))
				.andExpect(jsonPath("$.translations[0].languageCode").value("EN"))
				.andExpect(jsonPath("$.translations[0].name").value("Mona Lisa EN"))
				.andExpect(jsonPath("$.translations[1].artist").value("Leonardo DE"))
				.andExpect(jsonPath("$.translations[2].info").value("Oil on **poplar**"))
				.andReturn().getResponse().getContentAsString();
		String id = JsonPath.read(created, "$.id");

		mockMvc.perform(get("/api/art-pictures"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[?(@.id == '%s')].names.RU", id).value("Mona Lisa RU"))
				.andExpect(jsonPath("$[?(@.id == '%s')].artists.DE", id).value("Leonardo DE"))
				.andExpect(jsonPath("$[?(@.id == '%s')].year", id).value("c. 1503"))
				.andExpect(jsonPath("$[?(@.id == '%s')].imageName", id).value(image))
				.andExpect(jsonPath("$[0].translations").doesNotExist());

		mockMvc.perform(put("/api/art-pictures/{id}", id)
					.contentType(MediaType.APPLICATION_JSON)
					.content(picture("La Gioconda", "Da Vinci", "1503–1506", image, " ")))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.year").value("1503–1506"))
				.andExpect(jsonPath("$.translations[1].name").value("La Gioconda DE"))
				.andExpect(jsonPath("$.translations[1].info").doesNotExist());

		mockMvc.perform(get("/api/art-pictures/{id}", id))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.translations[0].artist").value("Da Vinci EN"));

		mockMvc.perform(delete("/api/art-pictures/{id}", id))
				.andExpect(status().isNoContent());
		mockMvc.perform(get("/api/art-pictures/{id}", id))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("art_picture_not_found"));
	}

	@Test
	void returnsFieldErrorsForMissingMainInfoAndAMissingLanguage() throws Exception {
		mockMvc.perform(post("/api/art-pictures")
					.contentType(MediaType.APPLICATION_JSON)
					.content("""
							{"year": " ", "imageName": "../secret.png", "translations": [
							  {"languageCode": "EN", "name": " ", "artist": "Leonardo"},
							  {"languageCode": "DE", "name": "Mona Lisa", "artist": ""}
							]}
							"""))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("validation_failed"))
				.andExpect(jsonPath("$.errors[?(@.field == 'year')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'imageName')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'translations')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'translations[0].name')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'translations[1].artist')]").exists());
	}

	@Test
	void refusesAnImageThatWasNeverUploaded() throws Exception {
		String missing = "00000000-0000-0000-0000-000000000000.png";

		mockMvc.perform(post("/api/art-pictures")
					.contentType(MediaType.APPLICATION_JSON)
					.content(picture("Name", "Artist", "1900", missing, null)))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("image_not_found"));
		mockMvc.perform(get("/api/art-pictures"))
				.andExpect(jsonPath("$[?(@.names.EN == 'Name EN')]").doesNotExist());
	}

	@Test
	void returnsNotFoundWhenUpdatingOrDeletingAnUnknownPicture() throws Exception {
		UUID unknown = UUID.fromString("00000000-0000-0000-0000-000000000000");

		mockMvc.perform(put("/api/art-pictures/{id}", unknown)
					.contentType(MediaType.APPLICATION_JSON)
					.content(picture("Name", "Artist", "1900", storedImage(), null)))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("art_picture_not_found"));
		mockMvc.perform(delete("/api/art-pictures/{id}", unknown))
				.andExpect(status().isNotFound());
	}

	@Test
	void startsWithTenFamousPicturesAndServesTheirImages() throws Exception {
		String list = mockMvc.perform(get("/api/art-pictures"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(10))
				.andExpect(jsonPath("$[?(@.names.EN == 'Mona Lisa')].artists.EN").value("Leonardo da Vinci"))
				.andExpect(jsonPath("$[?(@.names.EN == 'The Starry Night')].names.DE").value("Die Sternennacht"))
				.andExpect(jsonPath("$[?(@.names.EN == 'The Night Watch')].year").value("1642"))
				.andExpect(jsonPath("$[?(@.names.EN == 'The Scream')].names.RU").value("Крик"))
				.andReturn().getResponse().getContentAsString();
		List<String> ids = JsonPath.read(list, "$[*].id");

		for (String id : ids) {
			String detail = mockMvc.perform(get("/api/art-pictures/{id}", id))
					.andExpect(status().isOk())
					.andExpect(jsonPath("$.translations[0].info").isNotEmpty())
					.andExpect(jsonPath("$.translations[1].info").isNotEmpty())
					.andExpect(jsonPath("$.translations[2].info").isNotEmpty())
					.andReturn().getResponse().getContentAsString();
			mockMvc.perform(get("/api/inline-images/{name}", JsonPath.<String>read(detail, "$.imageName")))
					.andExpect(status().isOk())
					.andExpect(header().string("Content-Type", "image/jpeg"));
		}
	}

	@Test
	void storesTheMuseumAndTheArtistCountryInEveryLanguage() throws Exception {
		String image = storedImage();
		String created = mockMvc.perform(post("/api/art-pictures")
					.contentType(MediaType.APPLICATION_JSON)
					.content("""
							{"year": "1889", "imageName": "%s", "translations": [
							  {"languageCode": "EN", "name": "Irises", "artist": "Vincent van Gogh",
							   "museum": " Getty Center ", "artistCountry": "Netherlands"},
							  {"languageCode": "DE", "name": "Schwertlilien", "artist": "Vincent van Gogh",
							   "museum": "Getty Center", "artistCountry": "Niederlande"},
							  {"languageCode": "RU", "name": "Ирисы", "artist": "Винсент ван Гог", "museum": "  "}
							]}
							""".formatted(image)))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.translations[0].museum").value("Getty Center"))
				.andExpect(jsonPath("$.translations[1].artistCountry").value("Niederlande"))
				.andExpect(jsonPath("$.translations[2].museum").doesNotExist())
				.andReturn().getResponse().getContentAsString();
		String id = JsonPath.read(created, "$.id");
		mockMvc.perform(get("/api/art-pictures"))
				.andExpect(jsonPath("$[?(@.id == '%s')].museums.DE", id).value("Getty Center"));
	}

	@Test
	void theImportedPicturesKnowTheirMuseumAndTheCountryOfTheirArtist() throws Exception {
		String list = mockMvc.perform(get("/api/art-pictures"))
				.andExpect(jsonPath("$[?(@.names.EN == 'Mona Lisa')].museums.EN").value("Louvre, Paris"))
				.andExpect(jsonPath("$[?(@.names.EN == 'The Scream')].museums.RU").value("Национальный музей, Осло"))
				.andReturn().getResponse().getContentAsString();
		List<String> mona = JsonPath.read(list, "$[?(@.names.EN == 'Mona Lisa')].id");
		mockMvc.perform(get("/api/art-pictures/{id}", mona.getFirst()))
				.andExpect(jsonPath("$.translations[0].artistCountry").value("Italy"))
				.andExpect(jsonPath("$.translations[1].artistCountry").value("Italien"))
				.andExpect(jsonPath("$.translations[2].artistCountry").value("Италия"));
	}

	private String storedImage() throws Exception {
		String body = mockMvc.perform(multipart("/api/inline-images")
					.file(new MockMultipartFile("file", "painting.png", "image/png", PNG)))
				.andExpect(status().isCreated())
				.andReturn().getResponse().getContentAsString();
		return JsonPath.read(body, "$.name");
	}

	private static String picture(String name, String artist, String year, String image, String info) {
		StringBuilder translations = new StringBuilder();
		for (String code : new String[] {"EN", "DE", "RU"}) {
			translations.append(translations.isEmpty() ? "" : ",")
					.append("{\"languageCode\": \"%s\", \"name\": \"%s %s\", \"artist\": \"%s %s\""
							.formatted(code, name, code, artist, code))
					.append(info == null ? "" : ", \"info\": \"%s\"".formatted(info))
					.append("}");
		}
		return "{\"year\": \"%s\", \"imageName\": \"%s\", \"translations\": [%s]}"
				.formatted(year, image, translations);
	}
}
