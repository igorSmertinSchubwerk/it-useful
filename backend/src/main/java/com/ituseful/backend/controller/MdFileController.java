package com.ituseful.backend.controller;

import com.ituseful.backend.dto.MdFileDetailResponse;
import com.ituseful.backend.dto.MdFileListResponse;
import com.ituseful.backend.dto.MdFileWriteRequest;
import com.ituseful.backend.service.MdFileService;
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
@RequestMapping("/api/md-files")
@Tag(name = "Markdown files", description = "Store and read Markdown files")
public class MdFileController {

	private final MdFileService mdFileService;

	public MdFileController(MdFileService mdFileService) {
		this.mdFileService = mdFileService;
	}

	@GetMapping
	@Operation(summary = "List all Markdown files without their content")
	public List<MdFileListResponse> list() {
		return mdFileService.list();
	}

	@GetMapping("/{id}")
	@Operation(summary = "Read a Markdown file with its content")
	public MdFileDetailResponse get(@PathVariable UUID id) {
		return mdFileService.get(id);
	}

	@PostMapping
	@Operation(summary = "Create a Markdown file")
	public ResponseEntity<MdFileDetailResponse> create(@Valid @RequestBody MdFileWriteRequest request) {
		MdFileDetailResponse created = mdFileService.create(request);
		URI location = ServletUriComponentsBuilder.fromCurrentRequest()
				.path("/{id}")
				.buildAndExpand(created.id())
				.toUri();
		return ResponseEntity.created(location).body(created);
	}

	@PutMapping("/{id}")
	@Operation(summary = "Replace a Markdown file's name and content")
	public MdFileDetailResponse update(@PathVariable UUID id, @Valid @RequestBody MdFileWriteRequest request) {
		return mdFileService.update(id, request);
	}

	@DeleteMapping("/{id}")
	@Operation(summary = "Delete a Markdown file")
	public ResponseEntity<Void> delete(@PathVariable UUID id) {
		mdFileService.delete(id);
		return ResponseEntity.noContent().build();
	}
}
