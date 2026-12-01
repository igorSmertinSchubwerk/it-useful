package com.ituseful.backend.dto;

import com.ituseful.backend.domain.HistoryArticle;
import com.ituseful.backend.domain.LanguageCode;

import java.time.Instant;
import java.util.EnumMap;
import java.util.Map;
import java.util.UUID;

public record HistoryArticleListResponse(UUID id, Map<LanguageCode, String> titles, Instant updatedAt) {

	public static HistoryArticleListResponse of(HistoryArticle article) {
		var titles = new EnumMap<LanguageCode, String>(LanguageCode.class);
		article.getTranslations().forEach((code, text) -> titles.put(code, text.getTitle()));
		return new HistoryArticleListResponse(article.getId(), titles, article.getUpdatedAt());
	}
}
