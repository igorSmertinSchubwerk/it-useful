package com.ituseful.backend.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.ituseful.backend.domain.LanguageCode;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record PlantTranslationResponse(LanguageCode languageCode, String name, String passport, String care) {
}
