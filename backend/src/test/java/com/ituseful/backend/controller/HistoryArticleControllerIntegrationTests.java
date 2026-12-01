package com.ituseful.backend.controller;

import com.jayway.jsonpath.JsonPath;
import com.ituseful.backend.support.PostgresTestConfiguration;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

import static org.hamcrest.Matchers.matchesPattern;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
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
class HistoryArticleControllerIntegrationTests {

	private final MockMvc mockMvc;

	@Autowired
	HistoryArticleControllerIntegrationTests(MockMvc mockMvc) {
		this.mockMvc = mockMvc;
	}

	@Test
	void supportsTheCompleteCrudFlow() throws Exception {
		String created = mockMvc.perform(post("/api/history-articles")
					.contentType(MediaType.APPLICATION_JSON)
					.content(article("ENIAC", "Built in 1945", "The first **general** computer")))
				.andExpect(status().isCreated())
				.andExpect(header().string("Location", matchesPattern(".*/api/history-articles/[0-9a-f-]+")))
				.andExpect(jsonPath("$.translations.length()").value(3))
				.andExpect(jsonPath("$.translations[0].languageCode").value("EN"))
				.andExpect(jsonPath("$.translations[0].title").value("ENIAC EN"))
				.andExpect(jsonPath("$.translations[0].info").value("Built in 1945"))
				.andExpect(jsonPath("$.translations[1].languageCode").value("DE"))
				.andExpect(jsonPath("$.translations[2].description").value("The first **general** computer"))
				.andReturn().getResponse().getContentAsString();
		String id = JsonPath.read(created, "$.id");

		mockMvc.perform(get("/api/history-articles"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[?(@.id == '%s')].titles.RU", id).value("ENIAC RU"))
				.andExpect(jsonPath("$[0].translations").doesNotExist());

		mockMvc.perform(put("/api/history-articles/{id}", id)
					.contentType(MediaType.APPLICATION_JSON)
					.content(article("Colossus", " ", null)))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.translations[1].title").value("Colossus DE"))
				.andExpect(jsonPath("$.translations[1].info").doesNotExist())
				.andExpect(jsonPath("$.translations[1].description").doesNotExist());

		mockMvc.perform(get("/api/history-articles/{id}", id))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.translations.length()").value(3))
				.andExpect(jsonPath("$.translations[0].title").value("Colossus EN"));

		mockMvc.perform(delete("/api/history-articles/{id}", id))
				.andExpect(status().isNoContent());
		mockMvc.perform(get("/api/history-articles/{id}", id))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("history_article_not_found"));
	}

	@Test
	void returnsFieldErrorsForABlankTitleAndAMissingLanguage() throws Exception {
		mockMvc.perform(post("/api/history-articles")
					.contentType(MediaType.APPLICATION_JSON)
					.content("""
							{"translations": [
							  {"languageCode": "EN", "title": " "},
							  {"languageCode": "DE", "title": "Titel"}
							]}
							"""))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("validation_failed"))
				.andExpect(jsonPath("$.errors[?(@.field == 'translations')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'translations[0].title')]").exists());
	}

	@Test
	void rejectsATextAboveTheLimit() throws Exception {
		mockMvc.perform(post("/api/history-articles")
					.contentType(MediaType.APPLICATION_JSON)
					.content(article("Long", "a".repeat(50_001), null)))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.errors[?(@.field == 'translations[0].info')]").exists());
	}

	@Test
	void returnsNotFoundWhenUpdatingOrDeletingAnUnknownArticle() throws Exception {
		UUID unknown = UUID.fromString("00000000-0000-0000-0000-000000000000");

		mockMvc.perform(put("/api/history-articles/{id}", unknown)
					.contentType(MediaType.APPLICATION_JSON)
					.content(article("Title", null, null)))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("history_article_not_found"));
		mockMvc.perform(delete("/api/history-articles/{id}", unknown))
				.andExpect(status().isNotFound());
	}

	@Test
	void startsWithTheImportedArticlesAboutRomeGreeceAndEgypt() throws Exception {
		String list = mockMvc.perform(get("/api/history-articles"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(3))
				.andExpect(jsonPath("$[?(@.titles.EN == 'Ancient Greece')].titles.DE").value("Antikes Griechenland"))
				.andExpect(jsonPath("$[?(@.titles.EN == 'Ancient Egypt')].titles.RU").value("Древний Египет"))
				.andReturn().getResponse().getContentAsString();
		List<String> ids = JsonPath.read(list, "$[?(@.titles.EN == 'Ancient Rome')].id");

		mockMvc.perform(get("/api/history-articles/{id}", ids.getFirst()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.translations[0].info").value(org.hamcrest.Matchers.containsString("753 BC")))
				.andExpect(jsonPath("$.translations[1].title").value("Antikes Rom"))
				.andExpect(jsonPath("$.translations[1].description").isNotEmpty())
				.andExpect(jsonPath("$.translations[2].title").value("Древний Рим"))
				.andExpect(jsonPath("$.translations[2].info").value(org.hamcrest.Matchers.containsString("753 до н. э.")));
	}

	private static String article(String title, String info, String description) {
		StringBuilder translations = new StringBuilder();
		for (String code : new String[] {"EN", "DE", "RU"}) {
			translations.append(translations.isEmpty() ? "" : ",")
					.append("{\"languageCode\": \"%s\", \"title\": \"  %s %s  \"".formatted(code, title, code))
					.append(info == null ? "" : ", \"info\": \"%s\"".formatted(info))
					.append(description == null ? "" : ", \"description\": \"%s\"".formatted(description))
					.append("}");
		}
		return "{\"translations\": [" + translations + "]}";
	}
}
