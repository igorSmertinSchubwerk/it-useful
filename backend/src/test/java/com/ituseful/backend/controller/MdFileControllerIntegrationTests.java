package com.ituseful.backend.controller;

import com.ituseful.backend.repository.MdFileRepository;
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
class MdFileControllerIntegrationTests {

	private final MockMvc mockMvc;
	private final MdFileRepository mdFileRepository;

	@Autowired
	MdFileControllerIntegrationTests(MockMvc mockMvc, MdFileRepository mdFileRepository) {
		this.mockMvc = mockMvc;
		this.mdFileRepository = mdFileRepository;
	}

	@Test
	void supportsTheCompleteCrudFlow() throws Exception {
		mockMvc.perform(post("/api/md-files")
					.contentType(MediaType.APPLICATION_JSON)
					.content("""
							{"name": "  Deploy notes  ", "content": "# Deploy\\n\\nRun it."}
							"""))
				.andExpect(status().isCreated())
				.andExpect(header().string("Location", matchesPattern(".*/api/md-files/[0-9a-f-]+")))
				.andExpect(jsonPath("$.name").value("Deploy notes"))
				.andExpect(jsonPath("$.content").value("# Deploy\n\nRun it."));

		UUID id = mdFileRepository.findAll().getFirst().getId();
		mockMvc.perform(get("/api/md-files"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[?(@.id == '%s')].name", id).value("Deploy notes"))
				.andExpect(jsonPath("$[0].content").doesNotExist());

		mockMvc.perform(put("/api/md-files/{id}", id)
					.contentType(MediaType.APPLICATION_JSON)
					.content("""
							{"name": "Release notes", "content": ""}
							"""))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.name").value("Release notes"))
				.andExpect(jsonPath("$.content").value(""));

		mockMvc.perform(get("/api/md-files/{id}", id))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.name").value("Release notes"));

		mockMvc.perform(delete("/api/md-files/{id}", id))
				.andExpect(status().isNoContent());
		mockMvc.perform(get("/api/md-files/{id}", id))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("md_file_not_found"));
	}

	@Test
	void listsFilesByNameWithoutRegardToCase() throws Exception {
		for (String name : new String[] {"beta", "Alpha", "gamma"}) {
			mockMvc.perform(post("/api/md-files")
						.contentType(MediaType.APPLICATION_JSON)
						.content("{\"name\": \"%s\", \"content\": \"x\"}".formatted(name)))
					.andExpect(status().isCreated());
		}

		mockMvc.perform(get("/api/md-files"))
				.andExpect(jsonPath("$[0].name").value("Alpha"))
				.andExpect(jsonPath("$[1].name").value("beta"))
				.andExpect(jsonPath("$[2].name").value("gamma"));
	}

	@Test
	void returnsFieldErrorsForABlankNameAndMissingContent() throws Exception {
		mockMvc.perform(post("/api/md-files")
					.contentType(MediaType.APPLICATION_JSON)
					.content("{\"name\": \" \"}"))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("validation_failed"))
				.andExpect(jsonPath("$.errors[?(@.field == 'name')]").exists())
				.andExpect(jsonPath("$.errors[?(@.field == 'content')]").exists());
	}

	@Test
	void storesAFileOfThreeHundredThousandCyrillicCharacters() throws Exception {
		String content = "я".repeat(300_000);

		mockMvc.perform(post("/api/md-files")
					.contentType(MediaType.APPLICATION_JSON)
					.content("{\"name\": \"long\", \"content\": \"%s\"}".formatted(content)))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.content").value(content));
	}

	@Test
	void rejectsContentAboveTheLimit() throws Exception {
		String content = "a".repeat(300_001);

		mockMvc.perform(post("/api/md-files")
					.contentType(MediaType.APPLICATION_JSON)
					.content("{\"name\": \"big\", \"content\": \"%s\"}".formatted(content)))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.errors[?(@.field == 'content')]").exists());
	}

	@Test
	void returnsNotFoundWhenUpdatingOrDeletingAnUnknownFile() throws Exception {
		UUID unknown = UUID.fromString("00000000-0000-0000-0000-000000000000");

		mockMvc.perform(put("/api/md-files/{id}", unknown)
					.contentType(MediaType.APPLICATION_JSON)
					.content("{\"name\": \"n\", \"content\": \"c\"}"))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("md_file_not_found"));
		mockMvc.perform(delete("/api/md-files/{id}", unknown))
				.andExpect(status().isNotFound());
	}
}
