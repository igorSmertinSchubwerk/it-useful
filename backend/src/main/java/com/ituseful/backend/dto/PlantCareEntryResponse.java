package com.ituseful.backend.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.ituseful.backend.domain.LanguageCode;
import com.ituseful.backend.domain.PlantCareEntry;
import com.ituseful.backend.domain.PlantCareKind;

import java.time.LocalDate;
import java.util.EnumMap;
import java.util.Map;
import java.util.UUID;

/** One calendar entry with the number and names of its plant, so the calendar needs no second request. */
@JsonInclude(JsonInclude.Include.NON_NULL)
public record PlantCareEntryResponse(
		UUID id,
		UUID plantId,
		int plantNumber,
		Map<LanguageCode, String> plantNames,
		LocalDate dueOn,
		PlantCareKind kind,
		LocalDate doneOn,
		Map<LanguageCode, PlantCareTextResponse> texts
) {

	public static PlantCareEntryResponse of(PlantCareEntry entry) {
		var names = new EnumMap<LanguageCode, String>(LanguageCode.class);
		entry.getPlant().getTranslations().forEach((code, text) -> names.put(code, text.getName()));
		var texts = new EnumMap<LanguageCode, PlantCareTextResponse>(LanguageCode.class);
		entry.getTexts().forEach((code, text) -> texts.put(code, PlantCareTextResponse.of(text)));
		return new PlantCareEntryResponse(
				entry.getId(),
				entry.getPlant().getId(),
				entry.getPlant().getNumber(),
				names,
				entry.getDueOn(),
				entry.getKind(),
				entry.getDoneOn(),
				texts
		);
	}
}
