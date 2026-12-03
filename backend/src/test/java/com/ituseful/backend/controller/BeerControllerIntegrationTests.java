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
class BeerControllerIntegrationTests {

	private static final byte[] PNG = {
			(byte) 0x89, 'P', 'N', 'G', 0x0D, 0x0A, 0x1A, 0x0A
	};

	@TempDir
	static Path storageDirectory;

	private final MockMvc mockMvc;

	@Autowired
	BeerControllerIntegrationTests(MockMvc mockMvc) {
		this.mockMvc = mockMvc;
	}

	@DynamicPropertySource
	static void storageProperties(DynamicPropertyRegistry registry) {
		registry.add("app.storage.directory", () -> storageDirectory.toString());
	}

	@Test
	void supportsTheCompleteCrudFlow() throws Exception {
		String cover = storedImage();
		String second = storedImage();
		String created = mockMvc.perform(post("/api/beers")
					.contentType(MediaType.APPLICATION_JSON)
					.content(beer("  Westmalle  ", "Dubbel", "7.0", "9.5", images(cover, second))))
				.andExpect(status().isCreated())
				.andExpect(header().string("Location", matchesPattern(".*/api/beers/[0-9a-f-]+")))
				.andExpect(jsonPath("$.brand").value("Westmalle"))
				.andExpect(jsonPath("$.strength").value(7.0))
				.andExpect(jsonPath("$.sugarFree").value(false))
				.andExpect(jsonPath("$.rating").value(9.5))
				.andExpect(jsonPath("$.imageNames[0]").value(cover))
				.andExpect(jsonPath("$.imageNames[1]").value(second))
				.andExpect(jsonPath("$.translations.length()").value(3))
				.andExpect(jsonPath("$.translations[0].languageCode").value("EN"))
				.andExpect(jsonPath("$.translations[0].name").value("Dubbel EN"))
				.andExpect(jsonPath("$.translations[1].sort").value("Sort DE"))
				.andExpect(jsonPath("$.translations[1].kind").value("Kind DE"))
				.andExpect(jsonPath("$.translations[2].origin").value("Origin RU"))
				.andExpect(jsonPath("$.translations[2].brewed").value("Brewed RU"))
				.andReturn().getResponse().getContentAsString();
		String id = JsonPath.read(created, "$.id");

		mockMvc.perform(get("/api/beers"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[?(@.id == '%s')].brand", id).value("Westmalle"))
				.andExpect(jsonPath("$[?(@.id == '%s')].names.RU", id).value("Dubbel RU"))
				.andExpect(jsonPath("$[?(@.id == '%s')].imageName", id).value(cover))
				.andExpect(jsonPath("$[?(@.id == '%s')].rating", id).value(9.5))
				.andExpect(jsonPath("$[?(@.id == '%s')].updatedAt", id).exists())
				.andExpect(jsonPath("$[0].translations").doesNotExist());

		mockMvc.perform(put("/api/beers/{id}", id)
					.contentType(MediaType.APPLICATION_JSON)
					.content(beer("Sol", " ", "4.2", "6.5", images(second))))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.brand").value("Sol"))
				.andExpect(jsonPath("$.imageNames.length()").value(1))
				.andExpect(jsonPath("$.imageNames[0]").value(second))
				.andExpect(jsonPath("$.translations[0].name").doesNotExist());

		mockMvc.perform(get("/api/beers/{id}", id))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.rating").value(6.5));

		mockMvc.perform(delete("/api/beers/{id}", id))
				.andExpect(status().isNoContent());
		mockMvc.perform(get("/api/beers/{id}", id))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("beer_not_found"));
	}

	@Test
	void storesABeerWithoutAnImage() throws Exception {
		String created = mockMvc.perform(post("/api/beers")
					.contentType(MediaType.APPLICATION_JSON)
					.content(beer("Hanoi", "Premium", "4.9", "7.5", "[]")))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.imageNames.length()").value(0))
				.andReturn().getResponse().getContentAsString();
		String id = JsonPath.read(created, "$.id");

		mockMvc.perform(get("/api/beers"))
				.andExpect(jsonPath("$[?(@.id == '%s')].brand", id).value("Hanoi"))
				.andExpect(jsonPath("$[?(@.id == '%s')].imageName", id).doesNotExist());
	}

	@Test
	void returnsFieldErrorsForValuesOutOfRangeAndAMissingLanguage() throws Exception {
		String name = "00000000-0000-0000-0000-000000000000.png";
		mockMvc.perform(post("/api/beers")
					.contentType(MediaType.APPLICATION_JSON)
					.content("""
							{"brand": " ", "strength": 100.5, "sugarFree": null, "rating": 10.5,
							 "imageNames": ["../secret.png", "%1$s", "%1$s", "%1$s", "%1$s", "%1$s"],
							 "translations": [
							  {"languageCode": "EN", "sort": " ", "kind": "light", "origin": "China", "brewed": "China"},
							  {"languageCode": "DE", "sort": "Lager", "kind": "", "origin": "", "brewed": ""}
							]}
							""".formatted(name)))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("validation_failed"))
				.andExpect(jsonPath("$.errors[?(@.field == 'brand')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'strength')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'sugarFree')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'rating')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'imageNames')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'imageNames[0]')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'translations')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'translations[0].sort')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'translations[1].kind')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'translations[1].origin')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'translations[1].brewed')]").exists());
	}

	@Test
	void refusesAnImageThatWasNeverUploaded() throws Exception {
		String missing = "00000000-0000-0000-0000-000000000000.png";

		mockMvc.perform(post("/api/beers")
					.contentType(MediaType.APPLICATION_JSON)
					.content(beer("Ghost", "Lager", "5.0", "5.0", images(storedImage(), missing))))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("image_not_found"));
		mockMvc.perform(get("/api/beers"))
				.andExpect(jsonPath("$[?(@.brand == 'Ghost')]").doesNotExist());
	}

	@Test
	void returnsNotFoundWhenUpdatingOrDeletingAnUnknownBeer() throws Exception {
		UUID unknown = UUID.fromString("00000000-0000-0000-0000-000000000000");

		mockMvc.perform(put("/api/beers/{id}", unknown)
					.contentType(MediaType.APPLICATION_JSON)
					.content(beer("Brand", "Name", "5.0", "5.0", "[]")))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("beer_not_found"));
		mockMvc.perform(delete("/api/beers/{id}", unknown))
				.andExpect(status().isNotFound());
	}

	@Test
	void startsWithTheImportedBeersAndTheirPhotos() throws Exception {
		String list = mockMvc.perform(get("/api/beers"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(48))
				.andExpect(jsonPath("$[?(@.brand == 'Westmalle')].names.RU").value("Dubbel"))
				.andExpect(jsonPath("$[?(@.brand == 'Westmalle')].rating").value(9.0))
				.andExpect(jsonPath("$[?(@.brand == 'Westmalle')].strength").value(7.0))
				.andExpect(jsonPath("$[?(@.brand == 'Westmalle')].origins.DE").value("Belgien"))
				.andExpect(jsonPath("$[?(@.brand == 'Westmalle')].kinds.RU").value("тёмное"))
				.andReturn().getResponse().getContentAsString();
		List<String> ids = JsonPath.read(list, "$[?(@.brand == 'Westmalle')].id");
		List<String> covers = JsonPath.read(list, "$[?(@.brand == 'Westmalle')].imageName");

		mockMvc.perform(get("/api/beers/{id}", ids.getFirst()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.strength").value(7.0))
				.andExpect(jsonPath("$.sugarFree").value(false))
				.andExpect(jsonPath("$.translations[0].sort").value("Trappist dubbel"))
				.andExpect(jsonPath("$.translations[1].sort").value("Trappisten-Dubbel"))
				.andExpect(jsonPath("$.translations[1].origin").value("Belgien"))
				.andExpect(jsonPath("$.translations[2].kind").value("тёмное"));
		mockMvc.perform(get("/api/inline-images/{name}", covers.getFirst()))
				.andExpect(status().isOk())
				.andExpect(header().string("Content-Type", "image/jpeg"));
	}

	@Test
	void servesTheCoverOfEveryImportedBeerThatHasOne() throws Exception {
		String list = mockMvc.perform(get("/api/beers")).andReturn().getResponse().getContentAsString();
		List<String> covers = JsonPath.read(list, "$[*].imageName");

		org.assertj.core.api.Assertions.assertThat(covers).hasSize(44).doesNotHaveDuplicates();
		for (String cover : covers) {
			mockMvc.perform(get("/api/inline-images/{name}", cover))
					.andExpect(status().isOk());
		}
	}

	private String storedImage() throws Exception {
		String body = mockMvc.perform(multipart("/api/inline-images")
					.file(new MockMultipartFile("file", "bottle.png", "image/png", PNG)))
				.andExpect(status().isCreated())
				.andReturn().getResponse().getContentAsString();
		return JsonPath.read(body, "$.name");
	}

	private static String images(String... names) {
		return "[\"" + String.join("\", \"", names) + "\"]";
	}

	private static String beer(String brand, String name, String strength, String rating, String images) {
		StringBuilder translations = new StringBuilder();
		for (String code : new String[] {"EN", "DE", "RU"}) {
			translations.append(translations.isEmpty() ? "" : ",")
					.append("{\"languageCode\": \"%s\", \"name\": \"%s\"".formatted(code, name.isBlank() ? name : name + " " + code))
					.append(", \"sort\": \"Sort %1$s\", \"kind\": \"Kind %1$s\"".formatted(code))
					.append(", \"origin\": \"Origin %1$s\", \"brewed\": \"Brewed %1$s\"}".formatted(code));
		}
		return "{\"brand\": \"%s\", \"strength\": %s, \"sugarFree\": false, \"rating\": %s, \"imageNames\": %s, \"translations\": [%s]}"
				.formatted(brand, strength, rating, images, translations);
	}
}
