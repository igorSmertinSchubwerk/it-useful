package com.ituseful.backend.controller;

import com.ituseful.backend.dto.InlineImageResponse;
import com.ituseful.backend.exception.ImageNotFoundException;
import com.ituseful.backend.storage.UploadStorageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.UUID;

/**
 * Images placed inside a Markdown text.
 * A text refers to an image by its stored name, so no database record links the two.
 */
@RestController
@RequestMapping("/api/inline-images")
@Tag(name = "Inline images", description = "Upload and read images used inside Markdown texts")
public class InlineImageController {

	private final UploadStorageService storageService;

	public InlineImageController(UploadStorageService storageService) {
		this.storageService = storageService;
	}

	@PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "Upload an image for use inside a Markdown text")
	public ResponseEntity<InlineImageResponse> upload(
			@Parameter(description = "JPEG, PNG, or WebP image, up to 10 MiB") @RequestParam MultipartFile file
	) {
		String name = storageService.store(file).storageName();
		URI location = ServletUriComponentsBuilder.fromCurrentRequest().path("/{name}").buildAndExpand(name).toUri();
		return ResponseEntity.created(location).body(new InlineImageResponse(name));
	}

	@GetMapping("/{name:[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\\.(?:jpg|png|webp)}")
	@Operation(summary = "Read an image used inside a Markdown text")
	public ResponseEntity<Resource> download(@PathVariable String name) {
		if (!storageService.exists(name)) {
			throw new ImageNotFoundException(UUID.fromString(name.substring(0, 36)));
		}
		return ResponseEntity.ok()
				.contentType(MediaType.parseMediaType(storageService.contentTypeOf(name)))
				.body(storageService.load(name));
	}
}
