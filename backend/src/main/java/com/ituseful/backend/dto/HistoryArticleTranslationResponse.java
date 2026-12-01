package com.ituseful.backend.dto;

import com.ituseful.backend.domain.LanguageCode;

public record HistoryArticleTranslationResponse(
		LanguageCode languageCode,
		String title,
		String info,
		String description
) {
}
