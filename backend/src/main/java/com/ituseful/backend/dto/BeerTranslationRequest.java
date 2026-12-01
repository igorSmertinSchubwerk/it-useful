package com.ituseful.backend.dto;

import com.ituseful.backend.domain.LanguageCode;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record BeerTranslationRequest(
		@NotNull LanguageCode languageCode,
		@Size(max = 255) String name,
		@NotBlank @Size(max = 100) String sort,
		@NotBlank @Size(max = 100) String kind,
		@NotBlank @Size(max = 100) String origin,
		@NotBlank @Size(max = 100) String brewed
) implements LanguageTagged {
}
