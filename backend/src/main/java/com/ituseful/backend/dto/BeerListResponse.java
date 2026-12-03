package com.ituseful.backend.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.ituseful.backend.domain.Beer;
import com.ituseful.backend.domain.LanguageCode;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * What a beer card and the table row show. {@code imageName} is the cover,
 * missing for a beer without images.
 */
@JsonInclude(JsonInclude.Include.NON_NULL)
public record BeerListResponse(
		UUID id,
		String brand,
		Map<LanguageCode, String> names,
		Map<LanguageCode, String> origins,
		Map<LanguageCode, String> kinds,
		String imageName,
		BigDecimal strength,
		BigDecimal rating,
		Instant updatedAt
) {

	public static BeerListResponse of(Beer beer) {
		var names = new EnumMap<LanguageCode, String>(LanguageCode.class);
		var origins = new EnumMap<LanguageCode, String>(LanguageCode.class);
		var kinds = new EnumMap<LanguageCode, String>(LanguageCode.class);
		beer.getTranslations().forEach((code, text) -> {
			if (text.getName() != null) {
				names.put(code, text.getName());
			}
			origins.put(code, text.getOrigin());
			kinds.put(code, text.getKind());
		});
		List<String> images = beer.getImageNames();
		return new BeerListResponse(
				beer.getId(),
				beer.getBrand(),
				names,
				origins,
				kinds,
				images.isEmpty() ? null : images.getFirst(),
				beer.getStrength(),
				beer.getRating(),
				beer.getUpdatedAt()
		);
	}
}
