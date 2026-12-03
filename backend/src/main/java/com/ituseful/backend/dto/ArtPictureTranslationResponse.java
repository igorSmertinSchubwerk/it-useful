package com.ituseful.backend.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.ituseful.backend.domain.LanguageCode;

/** The texts of a picture in one language. Museum and artist country are left out when unknown. */
public record ArtPictureTranslationResponse(
		LanguageCode languageCode,
		String name,
		String artist,
		String info,
		@JsonInclude(JsonInclude.Include.NON_NULL) String museum,
		@JsonInclude(JsonInclude.Include.NON_NULL) String artistCountry
) {
}
