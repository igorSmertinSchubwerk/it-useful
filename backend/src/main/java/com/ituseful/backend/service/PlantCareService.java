package com.ituseful.backend.service;

import com.ituseful.backend.domain.PlantCareEntry;
import com.ituseful.backend.dto.PlantCareDoneRequest;
import com.ituseful.backend.dto.PlantCareEntryRequest;
import com.ituseful.backend.dto.PlantCareEntryResponse;
import com.ituseful.backend.exception.PlantCareEntryNotFoundException;
import com.ituseful.backend.repository.PlantCareEntryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class PlantCareService {

	private final PlantCareEntryRepository entryRepository;
	private final PlantService plantService;

	public PlantCareService(PlantCareEntryRepository entryRepository, PlantService plantService) {
		this.entryRepository = entryRepository;
		this.plantService = plantService;
	}

	@Transactional(readOnly = true)
	public List<PlantCareEntryResponse> calendar() {
		return entryRepository.findAllInCalendarOrder().stream()
				.map(PlantCareEntryResponse::of)
				.toList();
	}

	@Transactional
	public PlantCareEntryResponse add(UUID plantId, PlantCareEntryRequest request) {
		var entry = new PlantCareEntry(plantService.find(plantId), request.dueOn(), request.kind(), request.doneOn());
		return PlantCareEntryResponse.of(entryRepository.saveAndFlush(entry));
	}

	@Transactional
	public PlantCareEntryResponse markDone(UUID id, PlantCareDoneRequest request) {
		PlantCareEntry entry = find(id);
		entry.markDone(request.doneOn());
		entryRepository.flush();
		return PlantCareEntryResponse.of(entry);
	}

	private PlantCareEntry find(UUID id) {
		return entryRepository.findById(id).orElseThrow(() -> new PlantCareEntryNotFoundException(id));
	}
}
