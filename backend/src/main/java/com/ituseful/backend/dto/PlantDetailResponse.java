package com.ituseful.backend.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.ituseful.backend.domain.Plant;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record PlantDetailResponse(
		UUID id,
		int number,
		String latinName,
		List<String> imageNames,
		List<PlantTranslationResponse> translations,
		Instant createdAt,
		Instant updatedAt
) {

	public static PlantDetailResponse of(Plant plant) {
		List<PlantTranslationResponse> translations = plant.getTranslations().entrySet().stream()
				.map(entry -> new PlantTranslationResponse(
						entry.getKey(),
						entry.getValue().getName(),
						entry.getValue().getPassport(),
						entry.getValue().getCare()
				))
				.toList();
		return new PlantDetailResponse(
				plant.getId(),
				plant.getNumber(),
				plant.getLatinName(),
				plant.getImageNames(),
				translations,
				plant.getCreatedAt(),
				plant.getUpdatedAt()
		);
	}
}
