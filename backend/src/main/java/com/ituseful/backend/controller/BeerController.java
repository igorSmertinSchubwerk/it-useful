package com.ituseful.backend.controller;

import com.ituseful.backend.dto.BeerDetailResponse;
import com.ituseful.backend.dto.BeerListResponse;
import com.ituseful.backend.dto.BeerWriteRequest;
import com.ituseful.backend.service.BeerService;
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
@RequestMapping("/api/beers")
@Tag(name = "BeerJoy", description = "Create and manage multilingual beer cards")
public class BeerController {

	private final BeerService beerService;

	public BeerController(BeerService beerService) {
		this.beerService = beerService;
	}

	@GetMapping
	@Operation(summary = "List all beers with their cover image, localized names and rating")
	public List<BeerListResponse> list() {
		return beerService.list();
	}

	@GetMapping("/{id}")
	@Operation(summary = "Read a beer with all images and translations")
	public BeerDetailResponse get(@PathVariable UUID id) {
		return beerService.get(id);
	}

	@PostMapping
	@Operation(summary = "Create a beer")
	public ResponseEntity<BeerDetailResponse> create(@Valid @RequestBody BeerWriteRequest request) {
		BeerDetailResponse created = beerService.create(request);
		URI location = ServletUriComponentsBuilder.fromCurrentRequest()
				.path("/{id}")
				.buildAndExpand(created.id())
				.toUri();
		return ResponseEntity.created(location).body(created);
	}

	@PutMapping("/{id}")
	@Operation(summary = "Replace the values, images and translations of a beer")
	public BeerDetailResponse update(@PathVariable UUID id, @Valid @RequestBody BeerWriteRequest request) {
		return beerService.update(id, request);
	}

	@DeleteMapping("/{id}")
	@Operation(summary = "Delete a beer")
	public ResponseEntity<Void> delete(@PathVariable UUID id) {
		beerService.delete(id);
		return ResponseEntity.noContent().build();
	}
}
