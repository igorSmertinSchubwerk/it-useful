CREATE TABLE beer (
    id UUID PRIMARY KEY,
    brand VARCHAR(100) NOT NULL,
    strength NUMERIC(4, 1) NOT NULL,
    sugar_free BOOLEAN NOT NULL,
    rating NUMERIC(3, 1) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT beer_brand_not_blank CHECK (length(trim(brand)) > 0),
    CONSTRAINT beer_strength_range CHECK (strength BETWEEN 0 AND 100),
    CONSTRAINT beer_rating_range CHECK (rating BETWEEN 0 AND 10)
);

CREATE TABLE beer_image (
    beer_id UUID NOT NULL REFERENCES beer (id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    image_name VARCHAR(100) NOT NULL,
    PRIMARY KEY (beer_id, position)
);

CREATE TABLE beer_translation (
    beer_id UUID NOT NULL REFERENCES beer (id) ON DELETE CASCADE,
    language_code VARCHAR(2) NOT NULL,
    name VARCHAR(255),
    sort VARCHAR(100) NOT NULL,
    kind VARCHAR(100) NOT NULL,
    origin VARCHAR(100) NOT NULL,
    brewed VARCHAR(100) NOT NULL,
    PRIMARY KEY (beer_id, language_code),
    CONSTRAINT beer_translation_language_check
        CHECK (language_code IN ('EN', 'DE', 'RU')),
    CONSTRAINT beer_translation_sort_not_blank CHECK (length(trim(sort)) > 0),
    CONSTRAINT beer_translation_kind_not_blank CHECK (length(trim(kind)) > 0),
    CONSTRAINT beer_translation_origin_not_blank CHECK (length(trim(origin)) > 0),
    CONSTRAINT beer_translation_brewed_not_blank CHECK (length(trim(brewed)) > 0)
);
