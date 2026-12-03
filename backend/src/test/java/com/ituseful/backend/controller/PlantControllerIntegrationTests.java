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

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.containsString;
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
class PlantControllerIntegrationTests {

	private static final byte[] PNG = {
			(byte) 0x89, 'P', 'N', 'G', 0x0D, 0x0A, 0x1A, 0x0A
	};

	@TempDir
	static Path storageDirectory;

	private final MockMvc mockMvc;

	@Autowired
	PlantControllerIntegrationTests(MockMvc mockMvc) {
		this.mockMvc = mockMvc;
	}

	@DynamicPropertySource
	static void storageProperties(DynamicPropertyRegistry registry) {
		registry.add("app.storage.directory", () -> storageDirectory.toString());
	}

	@Test
	void supportsTheCompleteCrudFlow() throws Exception {
		String photo = storedImage();
		String created = mockMvc.perform(post("/api/plants")
					.contentType(MediaType.APPLICATION_JSON)
					.content(plant(101, "  Aloe vera  ", "Aloe", images(photo), "Sunny **sill**")))
				.andExpect(status().isCreated())
				.andExpect(header().string("Location", matchesPattern(".*/api/plants/[0-9a-f-]+")))
				.andExpect(jsonPath("$.number").value(101))
				.andExpect(jsonPath("$.latinName").value("Aloe vera"))
				.andExpect(jsonPath("$.imageNames[0]").value(photo))
				.andExpect(jsonPath("$.translations.length()").value(3))
				.andExpect(jsonPath("$.translations[0].languageCode").value("EN"))
				.andExpect(jsonPath("$.translations[0].name").value("Aloe EN"))
				.andExpect(jsonPath("$.translations[1].passport").value("Sunny **sill** DE"))
				.andExpect(jsonPath("$.translations[2].care").value("Water rarely RU"))
				.andReturn().getResponse().getContentAsString();
		String id = JsonPath.read(created, "$.id");

		mockMvc.perform(get("/api/plants"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[?(@.id == '%s')].number", id).value(101))
				.andExpect(jsonPath("$[?(@.id == '%s')].names.RU", id).value("Aloe RU"))
				.andExpect(jsonPath("$[?(@.id == '%s')].latinName", id).value("Aloe vera"))
				.andExpect(jsonPath("$[?(@.id == '%s')].imageName", id).value(photo))
				.andExpect(jsonPath("$[0].translations").doesNotExist());

		mockMvc.perform(put("/api/plants/{id}", id)
					.contentType(MediaType.APPLICATION_JSON)
					.content(plant(102, "Aloe arborescens", "Tree aloe", "[]", null)))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.number").value(102))
				.andExpect(jsonPath("$.imageNames.length()").value(0))
				.andExpect(jsonPath("$.translations[0].passport").doesNotExist());
		mockMvc.perform(get("/api/plants/{id}", id))
				.andExpect(jsonPath("$.translations[1].name").value("Tree aloe DE"));

		mockMvc.perform(delete("/api/plants/{id}", id)).andExpect(status().isNoContent());
		mockMvc.perform(get("/api/plants/{id}", id))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("plant_not_found"));
	}

	@Test
	void refusesANumberThatAnotherPlantHas() throws Exception {
		mockMvc.perform(post("/api/plants")
					.contentType(MediaType.APPLICATION_JSON)
					.content(plant(4, null, "Second monstera", "[]", null)))
				.andExpect(status().isConflict())
				.andExpect(jsonPath("$.code").value("plant_number_taken"));
	}

	@Test
	void returnsFieldErrorsForABlankNameAMissingLanguageAndNoNumber() throws Exception {
		mockMvc.perform(post("/api/plants")
					.contentType(MediaType.APPLICATION_JSON)
					.content("""
							{"imageNames": [], "translations": [
							  {"languageCode": "EN", "name": " "},
							  {"languageCode": "DE", "name": "Aloe"}
							]}
							"""))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.errors[?(@.field == 'number')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'translations')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'translations[0].name')]").exists());
	}

	@Test
	void startsWithTheImportedPlantsAndServesTheirPhotos() throws Exception {
		String list = mockMvc.perform(get("/api/plants"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(22))
				.andExpect(jsonPath("$[?(@.number == 4)].names.RU").value("Монстера"))
				.andExpect(jsonPath("$[?(@.number == 4)].latinName").value("Monstera deliciosa"))
				.andReturn().getResponse().getContentAsString();
		List<String> covers = JsonPath.read(list, "$[*].imageName");
		assertThat(covers).hasSize(22).doesNotHaveDuplicates();
		for (String cover : covers) {
			mockMvc.perform(get("/api/inline-images/{name}", cover))
					.andExpect(status().isOk())
					.andExpect(header().string("Content-Type", "image/jpeg"));
		}
		List<String> monstera = JsonPath.read(list, "$[?(@.number == 4)].id");
		mockMvc.perform(get("/api/plants/{id}", monstera.getFirst()))
				.andExpect(jsonPath("$.imageNames.length()").value(2))
				.andExpect(jsonPath("$.translations[0].passport").value(containsString("### State at the last inspection")))
				.andExpect(jsonPath("$.translations[1].care").value(containsString("### Gießhäufigkeit nach Jahreszeit")))
				.andExpect(jsonPath("$.translations[2].passport").value(containsString("Что это за растение")));
	}

	@Test
	void startsWithTheImportedCareCalendar() throws Exception {
		mockMvc.perform(get("/api/plant-care-entries"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(146))
				.andExpect(jsonPath("$[0].dueOn").value("2026-11-23"))
				.andExpect(jsonPath("$[0].plantNumber").value(1))
				.andExpect(jsonPath("$[0].kind").value("CHECK"))
				.andExpect(jsonPath("$[0].texts.RU.location").value("Зал · правый подоконник"))
				.andExpect(jsonPath("$[0].texts.EN.location").isNotEmpty())
				.andExpect(jsonPath("$[1].kind").value("WATER"))
				.andExpect(jsonPath("$[1].doneOn").value("2026-11-23"));
	}

	@Test
	void marksAnEntryDoneAndUndoneAndLogsAWatering() throws Exception {
		String calendar = mockMvc.perform(get("/api/plant-care-entries")).andReturn().getResponse().getContentAsString();
		List<String> planned = JsonPath.read(calendar, "$[?(!@.doneOn)].id");
		String entry = planned.getFirst();

		mockMvc.perform(put("/api/plant-care-entries/{id}/done", entry)
					.contentType(MediaType.APPLICATION_JSON)
					.content("{\"doneOn\": \"2026-12-03\"}"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.doneOn").value("2026-12-03"));
		mockMvc.perform(put("/api/plant-care-entries/{id}/done", entry)
					.contentType(MediaType.APPLICATION_JSON)
					.content("{\"doneOn\": null}"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.doneOn").doesNotExist());

		String plants = mockMvc.perform(get("/api/plants")).andReturn().getResponse().getContentAsString();
		List<String> kumquat = JsonPath.read(plants, "$[?(@.number == 3)].id");
		mockMvc.perform(post("/api/plants/{id}/care-entries", kumquat.getFirst())
					.contentType(MediaType.APPLICATION_JSON)
					.content("{\"kind\": \"WATER\", \"dueOn\": \"2026-12-03\", \"doneOn\": \"2026-12-03\"}"))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.plantNumber").value(3))
				.andExpect(jsonPath("$.kind").value("WATER"))
				.andExpect(jsonPath("$.texts").isEmpty());
		mockMvc.perform(get("/api/plant-care-entries"))
				.andExpect(jsonPath("$.length()").value(147));

		mockMvc.perform(put("/api/plant-care-entries/{id}/done", UUID.randomUUID())
					.contentType(MediaType.APPLICATION_JSON)
					.content("{\"doneOn\": null}"))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("plant_care_entry_not_found"));
	}

	@Test
	void refusesAnEntryWithoutKindOrDateAndDeletesEntriesWithTheirPlant() throws Exception {
		String plants = mockMvc.perform(get("/api/plants")).andReturn().getResponse().getContentAsString();
		List<String> orchid = JsonPath.read(plants, "$[?(@.number == 1)].id");
		mockMvc.perform(post("/api/plants/{id}/care-entries", orchid.getFirst())
					.contentType(MediaType.APPLICATION_JSON)
					.content("{\"kind\": \"FERTILIZE\"}"))
				.andExpect(status().isBadRequest());

		mockMvc.perform(delete("/api/plants/{id}", orchid.getFirst())).andExpect(status().isNoContent());
		mockMvc.perform(get("/api/plant-care-entries"))
				.andExpect(jsonPath("$[?(@.plantNumber == 1)]").isEmpty());
	}

	private String storedImage() throws Exception {
		String body = mockMvc.perform(multipart("/api/inline-images")
					.file(new MockMultipartFile("file", "plant.png", "image/png", PNG)))
				.andExpect(status().isCreated())
				.andReturn().getResponse().getContentAsString();
		return JsonPath.read(body, "$.name");
	}

	private static String images(String... names) {
		return "[\"" + String.join("\", \"", names) + "\"]";
	}

	private static String plant(int number, String latinName, String name, String images, String passport) {
		StringBuilder translations = new StringBuilder();
		for (String code : new String[] {"EN", "DE", "RU"}) {
			translations.append(translations.isEmpty() ? "" : ",")
					.append("{\"languageCode\": \"%s\", \"name\": \"%s %s\"".formatted(code, name, code))
					.append(passport == null ? "" : ", \"passport\": \"%s %s\"".formatted(passport, code))
					.append(passport == null ? "" : ", \"care\": \"Water rarely %s\"".formatted(code))
					.append("}");
		}
		return "{\"number\": %d, %s\"imageNames\": %s, \"translations\": [%s]}".formatted(
				number,
				latinName == null ? "" : "\"latinName\": \"%s\", ".formatted(latinName),
				images,
				translations
		);
	}
}
