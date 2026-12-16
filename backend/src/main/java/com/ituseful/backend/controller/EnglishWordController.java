package com.ituseful.backend.controller;

import com.ituseful.backend.dto.EnglishChapterResponse;
import com.ituseful.backend.dto.EnglishWordFreshRequest;
import com.ituseful.backend.dto.EnglishWordRequest;
import com.ituseful.backend.dto.EnglishWordResponse;
import com.ituseful.backend.service.EnglishWordService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/english-words")
@Tag(name = "English words", description = "English words and phrases with their Russian translation")
public class EnglishWordController {

	private final EnglishWordService wordService;

	public EnglishWordController(EnglishWordService wordService) {
		this.wordService = wordService;
	}

	@GetMapping("/chapters")
	@Operation(summary = "Count the entries of each letter and of the phrases")
	public List<EnglishChapterResponse> chapters() {
		return wordService.chapters();
	}

	@GetMapping
	@Operation(summary = "List the entries of a letter or of the phrases, all fresh ones, or everything")
	public List<EnglishWordResponse> list(
			@RequestParam(required = false) String chapter,
			@RequestParam(defaultValue = "false") boolean fresh
	) {
		return wordService.list(chapter, fresh);
	}

	@PostMapping
	@Operation(summary = "Add a word or phrase, which starts as fresh")
	public ResponseEntity<EnglishWordResponse> create(@Valid @RequestBody EnglishWordRequest request) {
		EnglishWordResponse created = wordService.create(request);
		URI location = ServletUriComponentsBuilder.fromCurrentRequest()
				.path("/{id}")
				.buildAndExpand(created.id())
				.toUri();
		return ResponseEntity.created(location).body(created);
	}

	@PutMapping("/{id}")
	@Operation(summary = "Replace the chapter and texts of an entry")
	public EnglishWordResponse update(@PathVariable UUID id, @Valid @RequestBody EnglishWordRequest request) {
		return wordService.update(id, request);
	}

	@PutMapping("/{id}/fresh")
	@Operation(summary = "Mark an entry as fresh or as known")
	public EnglishWordResponse markFresh(@PathVariable UUID id, @Valid @RequestBody EnglishWordFreshRequest request) {
		return wordService.markFresh(id, request.fresh());
	}

	@DeleteMapping("/{id}")
	@Operation(summary = "Delete an entry")
	public ResponseEntity<Void> delete(@PathVariable UUID id) {
		wordService.delete(id);
		return ResponseEntity.noContent().build();
	}
}
