package com.ituseful.backend.dto;

import com.ituseful.backend.domain.LanguageCode;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record PlantTranslationRequest(
		@NotNull LanguageCode languageCode,
		@NotBlank @Size(max = 255) String name,
		@Size(max = 50_000) String passport,
		@Size(max = 50_000) String care
) implements LanguageTagged {
}
