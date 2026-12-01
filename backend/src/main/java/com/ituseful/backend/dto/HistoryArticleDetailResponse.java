package com.ituseful.backend.dto;

import com.ituseful.backend.domain.HistoryArticle;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record HistoryArticleDetailResponse(
		UUID id,
		List<HistoryArticleTranslationResponse> translations,
		Instant createdAt,
		Instant updatedAt
) {

	public static HistoryArticleDetailResponse of(HistoryArticle article) {
		List<HistoryArticleTranslationResponse> translations = article.getTranslations().entrySet().stream()
				.map(entry -> new HistoryArticleTranslationResponse(
						entry.getKey(),
						entry.getValue().getTitle(),
						entry.getValue().getInfo(),
						entry.getValue().getDescription()
				))
				.toList();
		return new HistoryArticleDetailResponse(
				article.getId(),
				translations,
				article.getCreatedAt(),
				article.getUpdatedAt()
		);
	}
}
