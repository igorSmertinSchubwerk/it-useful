package com.ituseful.backend.dto;

import com.ituseful.backend.domain.ArtPicture;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record ArtPictureDetailResponse(
		UUID id,
		String year,
		String imageName,
		List<ArtPictureTranslationResponse> translations,
		Instant createdAt,
		Instant updatedAt
) {

	public static ArtPictureDetailResponse of(ArtPicture picture) {
		List<ArtPictureTranslationResponse> translations = picture.getTranslations().entrySet().stream()
				.map(entry -> new ArtPictureTranslationResponse(
						entry.getKey(),
						entry.getValue().getName(),
						entry.getValue().getArtist(),
						entry.getValue().getInfo(),
						entry.getValue().getMuseum(),
						entry.getValue().getArtistCountry()
				))
				.toList();
		return new ArtPictureDetailResponse(
				picture.getId(),
				picture.getYear(),
				picture.getImageName(),
				translations,
				picture.getCreatedAt(),
				picture.getUpdatedAt()
		);
	}
}
