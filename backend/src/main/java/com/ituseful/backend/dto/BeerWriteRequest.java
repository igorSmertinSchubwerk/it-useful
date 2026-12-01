package com.ituseful.backend.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.util.List;

public record BeerWriteRequest(
		@NotBlank @Size(max = 100) String brand,
		@NotNull @DecimalMin("0") @DecimalMax("100") @Digits(integer = 3, fraction = 1) BigDecimal strength,
		@NotNull Boolean sugarFree,
		@NotNull @DecimalMin("0") @DecimalMax("10") @Digits(integer = 2, fraction = 1) BigDecimal rating,
		@NotNull
		@Size(max = 5)
		List<
				@NotNull
				@Pattern(
						regexp = "[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\\.(?:jpg|png|webp)",
						message = "must be the name of an uploaded image"
				)
				String> imageNames,
		@NotNull @CompleteTranslations List<@NotNull @Valid BeerTranslationRequest> translations
) {
}
