package com.ituseful.backend.dto;

import com.ituseful.backend.domain.LanguageCode;

/** A translation in a write request, whatever texts it carries. */
public interface LanguageTagged {

	LanguageCode languageCode();
}
