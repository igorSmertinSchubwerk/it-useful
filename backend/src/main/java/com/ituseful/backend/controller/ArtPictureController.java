package com.ituseful.backend.controller;

import com.ituseful.backend.dto.ArtPictureDetailResponse;
import com.ituseful.backend.dto.ArtPictureListResponse;
import com.ituseful.backend.dto.ArtPictureWriteRequest;
import com.ituseful.backend.service.ArtPictureService;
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
@RequestMapping("/api/art-pictures")
@Tag(name = "Art", description = "Create and manage multilingual art pictures")
public class ArtPictureController {

	private final ArtPictureService artPictureService;

	public ArtPictureController(ArtPictureService artPictureService) {
		this.artPictureService = artPictureService;
	}

	@GetMapping
	@Operation(summary = "List all art pictures with localized names and artists")
	public List<ArtPictureListResponse> list() {
		return artPictureService.list();
	}

	@GetMapping("/{id}")
	@Operation(summary = "Read an art picture with all translations")
	public ArtPictureDetailResponse get(@PathVariable UUID id) {
		return artPictureService.get(id);
	}

	@PostMapping
	@Operation(summary = "Create an art picture")
	public ResponseEntity<ArtPictureDetailResponse> create(@Valid @RequestBody ArtPictureWriteRequest request) {
		ArtPictureDetailResponse created = artPictureService.create(request);
		URI location = ServletUriComponentsBuilder.fromCurrentRequest()
				.path("/{id}")
				.buildAndExpand(created.id())
				.toUri();
		return ResponseEntity.created(location).body(created);
	}

	@PutMapping("/{id}")
	@Operation(summary = "Replace the year, image and translations of an art picture")
	public ArtPictureDetailResponse update(@PathVariable UUID id, @Valid @RequestBody ArtPictureWriteRequest request) {
		return artPictureService.update(id, request);
	}

	@DeleteMapping("/{id}")
	@Operation(summary = "Delete an art picture")
	public ResponseEntity<Void> delete(@PathVariable UUID id) {
		artPictureService.delete(id);
		return ResponseEntity.noContent().build();
	}
}
