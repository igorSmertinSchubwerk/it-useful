package com.ituseful.backend.controller;

import com.ituseful.backend.support.PostgresTestConfiguration;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import java.nio.file.Path;

import static org.hamcrest.Matchers.matchesPattern;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@Import(PostgresTestConfiguration.class)
@AutoConfigureMockMvc
@ActiveProfiles("test")
class InlineImageControllerIntegrationTests {

	private static final byte[] PNG = {
			(byte) 0x89, 'P', 'N', 'G', 0x0D, 0x0A, 0x1A, 0x0A
	};

	@TempDir
	static Path storageDirectory;

	private final MockMvc mockMvc;

	@Autowired
	InlineImageControllerIntegrationTests(MockMvc mockMvc) {
		this.mockMvc = mockMvc;
	}

	@DynamicPropertySource
	static void storageProperties(DynamicPropertyRegistry registry) {
		registry.add("app.storage.directory", () -> storageDirectory.toString());
	}

	@Test
	void storesAnImageAndServesItUnderTheReturnedName() throws Exception {
		String body = mockMvc.perform(multipart("/api/inline-images")
					.file(new MockMultipartFile("file", "diagram.png", "image/png", PNG)))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.name").value(matchesPattern("[0-9a-f-]{36}\\.png")))
				.andReturn().getResponse().getContentAsString();
		String name = body.replaceAll(".*\"name\":\"([^\"]+)\".*", "$1");

		mockMvc.perform(get("/api/inline-images/{name}", name))
				.andExpect(status().isOk())
				.andExpect(content().contentType("image/png"))
				.andExpect(content().bytes(PNG));
	}

	@Test
	void rejectsAFileThatIsNotAnImage() throws Exception {
		mockMvc.perform(multipart("/api/inline-images")
					.file(new MockMultipartFile("file", "note.png", "image/png", "plain text".getBytes())))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("invalid_image"));
	}

	@Test
	void answersNotFoundForUnknownOrMalformedNames() throws Exception {
		mockMvc.perform(get("/api/inline-images/{name}", "00000000-0000-0000-0000-000000000000.png"))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.code").value("image_not_found"));
		mockMvc.perform(get("/api/inline-images/{name}", "passwd.png"))
				.andExpect(status().isNotFound());
	}
}
