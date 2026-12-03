package com.ituseful.backend.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.ituseful.backend.domain.PlantCareText;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record PlantCareTextResponse(String location, String action, String precaution, String note) {

	public static PlantCareTextResponse of(PlantCareText text) {
		return new PlantCareTextResponse(text.getLocation(), text.getAction(), text.getPrecaution(), text.getNote());
	}
}
