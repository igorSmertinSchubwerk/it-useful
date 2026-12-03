package com.ituseful.backend.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.ituseful.backend.domain.LanguageCode;
import com.ituseful.backend.domain.Plant;

import java.time.Instant;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/** What a plant card shows. {@code imageName} is the cover, missing for a plant without images. */
@JsonInclude(JsonInclude.Include.NON_NULL)
public record PlantListResponse(
		UUID id,
		int number,
		Map<LanguageCode, String> names,
		String latinName,
		String imageName,
		Instant updatedAt
) {

	public static PlantListResponse of(Plant plant) {
		var names = new EnumMap<LanguageCode, String>(LanguageCode.class);
		plant.getTranslations().forEach((code, text) -> names.put(code, text.getName()));
		List<String> images = plant.getImageNames();
		return new PlantListResponse(
				plant.getId(),
				plant.getNumber(),
				names,
				plant.getLatinName(),
				images.isEmpty() ? null : images.getFirst(),
				plant.getUpdatedAt()
		);
	}
}
