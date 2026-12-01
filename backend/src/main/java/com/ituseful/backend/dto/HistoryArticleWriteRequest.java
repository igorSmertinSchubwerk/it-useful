package com.ituseful.backend.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record HistoryArticleWriteRequest(
		@NotNull @CompleteTranslations List<@NotNull @Valid HistoryArticleTranslationRequest> translations
) {
}
