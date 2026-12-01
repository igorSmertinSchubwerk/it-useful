package com.ituseful.backend.dto;

import com.ituseful.backend.domain.Beer;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record BeerDetailResponse(
		UUID id,
		String brand,
		BigDecimal strength,
		boolean sugarFree,
		BigDecimal rating,
		List<String> imageNames,
		List<BeerTranslationResponse> translations,
		Instant createdAt,
		Instant updatedAt
) {

	public static BeerDetailResponse of(Beer beer) {
		List<BeerTranslationResponse> translations = beer.getTranslations().entrySet().stream()
				.map(entry -> new BeerTranslationResponse(
						entry.getKey(),
						entry.getValue().getName(),
						entry.getValue().getSort(),
						entry.getValue().getKind(),
						entry.getValue().getOrigin(),
						entry.getValue().getBrewed()
				))
				.toList();
		return new BeerDetailResponse(
				beer.getId(),
				beer.getBrand(),
				beer.getStrength(),
				beer.isSugarFree(),
				beer.getRating(),
				beer.getImageNames(),
				translations,
				beer.getCreatedAt(),
				beer.getUpdatedAt()
		);
	}
}
