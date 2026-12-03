package com.ituseful.backend.dto;

import com.ituseful.backend.domain.LanguageCode;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ArtPictureTranslationRequest(
		@NotNull LanguageCode languageCode,
		@NotBlank @Size(max = 255) String name,
		@NotBlank @Size(max = 255) String artist,
		@Size(max = 50_000) String info,
		@Size(max = 255) String museum,
		@Size(max = 100) String artistCountry
) implements LanguageTagged {
}
