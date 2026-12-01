package com.ituseful.backend.dto;

import com.ituseful.backend.domain.LanguageCode;

public record ArtPictureTranslationResponse(LanguageCode languageCode, String name, String artist, String info) {
}
