package com.ituseful.backend.dto;

import com.ituseful.backend.domain.ArtPicture;
import com.ituseful.backend.domain.LanguageCode;

import java.time.Instant;
import java.util.EnumMap;
import java.util.Map;
import java.util.UUID;

public record ArtPictureListResponse(
		UUID id,
		Map<LanguageCode, String> names,
		Map<LanguageCode, String> artists,
		Map<LanguageCode, String> museums,
		String year,
		String imageName,
		Instant updatedAt
) {

	public static ArtPictureListResponse of(ArtPicture picture) {
		var names = new EnumMap<LanguageCode, String>(LanguageCode.class);
		var artists = new EnumMap<LanguageCode, String>(LanguageCode.class);
		var museums = new EnumMap<LanguageCode, String>(LanguageCode.class);
		picture.getTranslations().forEach((code, text) -> {
			names.put(code, text.getName());
			artists.put(code, text.getArtist());
			if (text.getMuseum() != null) {
				museums.put(code, text.getMuseum());
			}
		});
		return new ArtPictureListResponse(
				picture.getId(), names, artists, museums, picture.getYear(), picture.getImageName(), picture.getUpdatedAt());
	}
}
