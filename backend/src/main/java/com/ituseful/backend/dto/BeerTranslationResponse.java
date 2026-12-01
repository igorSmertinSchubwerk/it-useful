package com.ituseful.backend.dto;

import com.ituseful.backend.domain.LanguageCode;

public record BeerTranslationResponse(
		LanguageCode languageCode,
		String name,
		String sort,
		String kind,
		String origin,
		String brewed
) {
}
