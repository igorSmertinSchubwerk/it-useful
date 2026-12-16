package com.ituseful.backend.dto;

/** How many entries a letter, or the phrases, have. A letter without entries is left out. */
public record EnglishChapterResponse(String chapter, long count) {
}
