CREATE TABLE art_picture (
    id UUID PRIMARY KEY,
    year_label VARCHAR(50) NOT NULL,
    image_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT art_picture_year_not_blank CHECK (length(trim(year_label)) > 0)
);

CREATE TABLE art_picture_translation (
    picture_id UUID NOT NULL REFERENCES art_picture (id) ON DELETE CASCADE,
    language_code VARCHAR(2) NOT NULL,
    name VARCHAR(255) NOT NULL,
    artist VARCHAR(255) NOT NULL,
    info TEXT,
    PRIMARY KEY (picture_id, language_code),
    CONSTRAINT art_picture_translation_language_check
        CHECK (language_code IN ('EN', 'DE', 'RU')),
    CONSTRAINT art_picture_translation_name_not_blank
        CHECK (length(trim(name)) > 0),
    CONSTRAINT art_picture_translation_artist_not_blank
        CHECK (length(trim(artist)) > 0)
);
