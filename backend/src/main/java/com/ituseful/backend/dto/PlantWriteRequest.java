package com.ituseful.backend.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.List;

public record PlantWriteRequest(
		@NotNull @Min(1) @Max(9999) Integer number,
		@Size(max = 255) String latinName,
		@NotNull
		@Size(max = 5)
		List<
				@NotNull
				@Pattern(
						regexp = "[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\\.(?:jpg|png|webp)",
						message = "must be the name of an uploaded image"
				)
				String> imageNames,
		@NotNull @CompleteTranslations List<@NotNull @Valid PlantTranslationRequest> translations
) {
}
