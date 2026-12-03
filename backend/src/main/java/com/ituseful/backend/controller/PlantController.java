package com.ituseful.backend.controller;

import com.ituseful.backend.dto.PlantCareEntryRequest;
import com.ituseful.backend.dto.PlantCareEntryResponse;
import com.ituseful.backend.dto.PlantDetailResponse;
import com.ituseful.backend.dto.PlantListResponse;
import com.ituseful.backend.dto.PlantWriteRequest;
import com.ituseful.backend.service.PlantCareService;
import com.ituseful.backend.service.PlantService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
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
@RequestMapping("/api/plants")
@Tag(name = "Plants", description = "Plant passports with photos and their care calendar")
public class PlantController {

	private final PlantService plantService;
	private final PlantCareService careService;

	public PlantController(PlantService plantService, PlantCareService careService) {
		this.plantService = plantService;
		this.careService = careService;
	}

	@GetMapping
	@Operation(summary = "List all plants by number with their cover photo and localized names")
	public List<PlantListResponse> list() {
		return plantService.list();
	}

	@GetMapping("/{id}")
	@Operation(summary = "Read a plant with all photos, its passport and care texts")
	public PlantDetailResponse get(@PathVariable UUID id) {
		return plantService.get(id);
	}

	@PostMapping
	@Operation(summary = "Create a plant")
	public ResponseEntity<PlantDetailResponse> create(@Valid @RequestBody PlantWriteRequest request) {
		PlantDetailResponse created = plantService.create(request);
		URI location = ServletUriComponentsBuilder.fromCurrentRequest()
				.path("/{id}")
				.buildAndExpand(created.id())
				.toUri();
		return ResponseEntity.created(location).body(created);
	}

	@PutMapping("/{id}")
	@Operation(summary = "Replace the number, photos and texts of a plant")
	public PlantDetailResponse update(@PathVariable UUID id, @Valid @RequestBody PlantWriteRequest request) {
		return plantService.update(id, request);
	}

	@DeleteMapping("/{id}")
	@Operation(summary = "Delete a plant with its calendar entries")
	public ResponseEntity<Void> delete(@PathVariable UUID id) {
		plantService.delete(id);
		return ResponseEntity.noContent().build();
	}

	@PostMapping("/{id}/care-entries")
	@Operation(summary = "Add a calendar entry to a plant, for example a watering done today")
	public ResponseEntity<PlantCareEntryResponse> addCareEntry(
			@PathVariable UUID id,
			@Valid @RequestBody PlantCareEntryRequest request
	) {
		return ResponseEntity.status(HttpStatus.CREATED).body(careService.add(id, request));
	}
}
