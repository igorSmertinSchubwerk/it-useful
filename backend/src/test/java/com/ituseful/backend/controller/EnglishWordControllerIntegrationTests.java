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

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.contains;
import static org.hamcrest.Matchers.everyItem;
import static org.hamcrest.Matchers.is;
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
class EnglishWordControllerIntegrationTests {

	private final MockMvc mockMvc;

	@Autowired
	EnglishWordControllerIntegrationTests(MockMvc mockMvc) {
		this.mockMvc = mockMvc;
	}

	@Test
	void supportsTheCompleteCrudFlowAndStartsANewWordAsFresh() throws Exception {
		String created = mockMvc.perform(post("/api/english-words")
					.contentType(MediaType.APPLICATION_JSON)
					.content(word("X", "  xylophone ", "marimba", "[ˈzaɪləfəʊn]", "ксилофон")))
				.andExpect(status().isCreated())
				.andExpect(header().string("Location", matchesPattern(".*/api/english-words/[0-9a-f-]+")))
				.andExpect(jsonPath("$.chapter").value("X"))
				.andExpect(jsonPath("$.word").value("xylophone"))
				.andExpect(jsonPath("$.synonyms").value("marimba"))
				.andExpect(jsonPath("$.transcription").value("[ˈzaɪləfəʊn]"))
				.andExpect(jsonPath("$.translation").value("ксилофон"))
				.andExpect(jsonPath("$.fresh").value(true))
				.andReturn().getResponse().getContentAsString();
		String id = JsonPath.read(created, "$.id");

		mockMvc.perform(get("/api/english-words").param("chapter", "X"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[*].word", contains("xenophobia", "xylophone")));

		mockMvc.perform(put("/api/english-words/{id}", id)
					.contentType(MediaType.APPLICATION_JSON)
					.content(word("X", "xylophonist", " ", null, "ксилофонист")))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.word").value("xylophonist"))
				.andExpect(jsonPath("$.synonyms").doesNotExist())
				.andExpect(jsonPath("$.transcription").doesNotExist())
				.andExpect(jsonPath("$.fresh").value(true));

		mockMvc.perform(put("/api/english-words/{id}/fresh", id)
					.contentType(MediaType.APPLICATION_JSON)
					.content("{\"fresh\": false}"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.word").value("xylophonist"))
				.andExpect(jsonPath("$.fresh").value(false));
		mockMvc.perform(get("/api/english-words").param("chapter", "X"))
				.andExpect(jsonPath("$[?(@.id == '%s')].fresh", id).value(false));

		mockMvc.perform(delete("/api/english-words/{id}", id)).andExpect(status().isNoContent());
		mockMvc.perform(get("/api/english-words").param("chapter", "X"))
				.andExpect(jsonPath("$[*].word", contains("xenophobia")));
	}

	@Test
	void answersNotFoundForAnUnknownWord() throws Exception {
		UUID unknown = UUID.randomUUID();
		mockMvc.perform(put("/api/english-words/{id}", unknown)
					.contentType(MediaType.APPLICATION_JSON)
					.content(word("A", "apple", null, null, "яблоко")))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("english_word_not_found"));
		mockMvc.perform(put("/api/english-words/{id}/fresh", unknown)
					.contentType(MediaType.APPLICATION_JSON)
					.content("{\"fresh\": true}"))
				.andExpect(status().isNotFound());
		mockMvc.perform(delete("/api/english-words/{id}", unknown)).andExpect(status().isNotFound());
	}

	@Test
	void returnsFieldErrorsForAnUnknownChapterAndBlankTexts() throws Exception {
		mockMvc.perform(post("/api/english-words")
					.contentType(MediaType.APPLICATION_JSON)
					.content(word("AB", " ", null, null, "")))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.errors[?(@.field == 'chapter')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'word')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'translation')]").exists());
	}

	@Test
	void requiresTheFreshMarkInItsRequest() throws Exception {
		String list = mockMvc.perform(get("/api/english-words").param("chapter", "X"))
				.andReturn().getResponse().getContentAsString();
		mockMvc.perform(put("/api/english-words/{id}/fresh", JsonPath.<String>read(list, "$[0].id"))
					.contentType(MediaType.APPLICATION_JSON)
					.content("{}"))
				.andExpect(status().isBadRequest());
	}

	@Test
	void startsWithTheImportedVocabulary() throws Exception {
		String chapters = mockMvc.perform(get("/api/english-words/chapters"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[?(@.chapter == 'A')].count").value(363))
				.andExpect(jsonPath("$[?(@.chapter == 'S')].count").value(691))
				.andExpect(jsonPath("$[?(@.chapter == 'X')].count").value(1))
				.andExpect(jsonPath("$[?(@.chapter == 'PHRASES')].count").value(300))
				.andReturn().getResponse().getContentAsString();
		List<Integer> counts = JsonPath.read(chapters, "$[*].count");
		assertThat(counts).hasSize(27);
		assertThat(counts.stream().mapToInt(Integer::intValue).sum()).isEqualTo(5925);

		mockMvc.perform(get("/api/english-words").param("fresh", "true"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(177))
				.andExpect(jsonPath("$[*].fresh", everyItem(is(true))))
				.andExpect(jsonPath("$[?(@.word == 'timid')].translation").value("робкий, застенчивый"))
				.andExpect(jsonPath("$[?(@.word == 'work out')].chapter").value("PHRASES"));

		mockMvc.perform(get("/api/english-words").param("chapter", "S"))
				.andExpect(jsonPath("$[?(@.word == 'string (strung, strung)')].translation")
						.value("нить, струна, веревка\nнанизывать, натягивать"))
				.andExpect(jsonPath("$[?(@.word == 'smirk')].synonyms").value("grin, smile, sneer"));

		mockMvc.perform(get("/api/english-words"))
				.andExpect(jsonPath("$.length()").value(5925));
	}

	private static String word(String chapter, String word, String synonyms, String transcription, String translation) {
		return """
				{"chapter": %s, "word": %s, "synonyms": %s, "transcription": %s, "translation": %s}
				""".formatted(quoted(chapter), quoted(word), quoted(synonyms), quoted(transcription), quoted(translation));
	}

	private static String quoted(String value) {
		return value == null ? "null" : '"' + value + '"';
	}
}
