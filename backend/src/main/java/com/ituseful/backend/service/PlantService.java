package com.ituseful.backend.service;

import com.ituseful.backend.domain.LanguageCode;
import com.ituseful.backend.domain.Plant;
import com.ituseful.backend.domain.PlantText;
import com.ituseful.backend.dto.PlantDetailResponse;
import com.ituseful.backend.dto.PlantListResponse;
import com.ituseful.backend.dto.PlantWriteRequest;
import com.ituseful.backend.exception.ImageNotFoundException;
import com.ituseful.backend.exception.PlantNotFoundException;
import com.ituseful.backend.exception.PlantNumberTakenException;
import com.ituseful.backend.repository.PlantRepository;
import com.ituseful.backend.storage.UploadStorageService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class PlantService {

	private final PlantRepository plantRepository;
	private final UploadStorageService storageService;

	public PlantService(PlantRepository plantRepository, UploadStorageService storageService) {
		this.plantRepository = plantRepository;
		this.storageService = storageService;
	}

	@Transactional(readOnly = true)
	public List<PlantListResponse> list() {
		return plantRepository.findAllByNumber().stream()
				.map(PlantListResponse::of)
				.toList();
	}

	@Transactional(readOnly = true)
	public PlantDetailResponse get(UUID id) {
		return PlantDetailResponse.of(find(id));
	}

	@Transactional
	public PlantDetailResponse create(PlantWriteRequest request) {
		requireFreeNumber(request.number(), null);
		requireStoredImages(request.imageNames());
		Plant plant = new Plant(request.number(), request.latinName(), request.imageNames(), texts(request));
		return PlantDetailResponse.of(plantRepository.saveAndFlush(plant));
	}

	@Transactional
	public PlantDetailResponse update(UUID id, PlantWriteRequest request) {
		Plant plant = find(id);
		requireFreeNumber(request.number(), id);
		requireStoredImages(request.imageNames());
		plant.rewrite(request.number(), request.latinName(), request.imageNames(), texts(request));
		plantRepository.flush();
		return PlantDetailResponse.of(plant);
	}

	@Transactional
	public void delete(UUID id) {
		plantRepository.delete(find(id));
	}

	Plant find(UUID id) {
		return plantRepository.findById(id).orElseThrow(() -> new PlantNotFoundException(id));
	}

	// The number ties a plant to its photos and calendar, so two plants never share one.
	private void requireFreeNumber(int number, UUID owner) {
		plantRepository.findByNumber(number)
				.filter(other -> !other.getId().equals(owner))
				.ifPresent(other -> {
					throw new PlantNumberTakenException(number);
				});
	}

	// A plant whose image file is missing would show a broken frame to every reader.
	private void requireStoredImages(List<String> imageNames) {
		imageNames.stream()
				.filter(name -> !storageService.exists(name))
				.findFirst()
				.ifPresent(name -> {
					throw new ImageNotFoundException(UUID.fromString(name.substring(0, 36)));
				});
	}

	private static Map<LanguageCode, PlantText> texts(PlantWriteRequest request) {
		var texts = new EnumMap<LanguageCode, PlantText>(LanguageCode.class);
		request.translations().forEach(translation -> texts.put(
				translation.languageCode(),
				new PlantText(translation.name(), translation.passport(), translation.care())
		));
		return texts;
	}
}
