package com.ituseful.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record EnglishWordRequest(
		@NotNull @Pattern(regexp = "[A-Z]|PHRASES", message = "must be a letter from A to Z or PHRASES") String chapter,
		@NotBlank @Size(max = 255) String word,
		@Size(max = 255) String synonyms,
		@Size(max = 255) String transcription,
		@NotBlank @Size(max = 1000) String translation
) {
}
