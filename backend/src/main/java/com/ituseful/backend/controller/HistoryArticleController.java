package com.ituseful.backend.controller;

import com.ituseful.backend.dto.HistoryArticleDetailResponse;
import com.ituseful.backend.dto.HistoryArticleListResponse;
import com.ituseful.backend.dto.HistoryArticleWriteRequest;
import com.ituseful.backend.service.HistoryArticleService;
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
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/history-articles")
@Tag(name = "History", description = "Create and manage multilingual history articles")
public class HistoryArticleController {

	private final HistoryArticleService historyArticleService;

	public HistoryArticleController(HistoryArticleService historyArticleService) {
		this.historyArticleService = historyArticleService;
	}

	@GetMapping
	@Operation(summary = "List all history articles with localized titles")
	public List<HistoryArticleListResponse> list() {
		return historyArticleService.list();
	}

	@GetMapping("/{id}")
	@Operation(summary = "Read a history article with all translations")
	public HistoryArticleDetailResponse get(@PathVariable UUID id) {
		return historyArticleService.get(id);
	}

	@PostMapping
	@Operation(summary = "Create a history article")
	public ResponseEntity<HistoryArticleDetailResponse> create(@Valid @RequestBody HistoryArticleWriteRequest request) {
		HistoryArticleDetailResponse created = historyArticleService.create(request);
		URI location = ServletUriComponentsBuilder.fromCurrentRequest()
				.path("/{id}")
				.buildAndExpand(created.id())
				.toUri();
		return ResponseEntity.created(location).body(created);
	}

	@PutMapping("/{id}")
	@Operation(summary = "Replace the translations of a history article")
	public HistoryArticleDetailResponse update(@PathVariable UUID id, @Valid @RequestBody HistoryArticleWriteRequest request) {
		return historyArticleService.update(id, request);
	}

	@DeleteMapping("/{id}")
	@Operation(summary = "Delete a history article")
	public ResponseEntity<Void> delete(@PathVariable UUID id) {
		historyArticleService.delete(id);
		return ResponseEntity.noContent().build();
	}
}
