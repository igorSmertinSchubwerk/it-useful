CREATE TABLE english_word (
    id UUID PRIMARY KEY,
    chapter VARCHAR(7) NOT NULL,
    word VARCHAR(255) NOT NULL,
    synonyms VARCHAR(255),
    transcription VARCHAR(255),
    translation VARCHAR(1000) NOT NULL,
    fresh BOOLEAN NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT english_word_chapter_check CHECK (chapter ~ '^([A-Z]|PHRASES)$'),
    CONSTRAINT english_word_word_not_blank CHECK (length(trim(word)) > 0),
    CONSTRAINT english_word_translation_not_blank CHECK (length(trim(translation)) > 0)
);
