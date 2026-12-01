CREATE TABLE history_article (
    id UUID PRIMARY KEY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE history_article_translation (
    article_id UUID NOT NULL REFERENCES history_article (id) ON DELETE CASCADE,
    language_code VARCHAR(2) NOT NULL,
    title VARCHAR(255) NOT NULL,
    info TEXT,
    description TEXT,
    PRIMARY KEY (article_id, language_code),
    CONSTRAINT history_article_translation_language_check
        CHECK (language_code IN ('EN', 'DE', 'RU')),
    CONSTRAINT history_article_translation_title_not_blank
        CHECK (length(trim(title)) > 0)
);
