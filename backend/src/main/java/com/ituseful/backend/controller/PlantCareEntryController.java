package com.ituseful.backend.controller;

import com.ituseful.backend.dto.PlantCareDoneRequest;
import com.ituseful.backend.dto.PlantCareEntryResponse;
import com.ituseful.backend.service.PlantCareService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/plant-care-entries")
@Tag(name = "Plants", description = "Plant passports with photos and their care calendar")
public class PlantCareEntryController {

	private final PlantCareService careService;

	public PlantCareEntryController(PlantCareService careService) {
		this.careService = careService;
	}

	@GetMapping
	@Operation(summary = "List the care calendar of all plants by date and plant number")
	public List<PlantCareEntryResponse> calendar() {
		return careService.calendar();
	}

	@PutMapping("/{id}/done")
	@Operation(summary = "Mark a calendar entry as done on a day, or as not done with a null day")
	public PlantCareEntryResponse markDone(@PathVariable UUID id, @RequestBody PlantCareDoneRequest request) {
		return careService.markDone(id, request);
	}
}
