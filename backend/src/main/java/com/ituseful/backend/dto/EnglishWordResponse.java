package com.ituseful.backend.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.ituseful.backend.domain.EnglishWord;

import java.time.Instant;
import java.util.UUID;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record EnglishWordResponse(
		UUID id,
		String chapter,
		String word,
		String synonyms,
		String transcription,
		String translation,
		boolean fresh,
		Instant updatedAt
) {

	public static EnglishWordResponse of(EnglishWord word) {
		return new EnglishWordResponse(
				word.getId(),
				word.getChapter(),
				word.getWord(),
				word.getSynonyms(),
				word.getTranscription(),
				word.getTranslation(),
				word.isFresh(),
				word.getUpdatedAt()
		);
	}
}
