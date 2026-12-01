package com.ituseful.backend.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.List;

public record ArtPictureWriteRequest(
		@NotBlank @Size(max = 50) String year,
		@NotNull
		@Pattern(
				regexp = "[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\\.(?:jpg|png|webp)",
				message = "must be the name of an uploaded image"
		)
		String imageName,
		@NotNull @CompleteTranslations List<@NotNull @Valid ArtPictureTranslationRequest> translations
) {
}
