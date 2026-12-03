CREATE TABLE plant (
    id UUID PRIMARY KEY,
    number INTEGER NOT NULL,
    latin_name VARCHAR(255),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT plant_number_unique UNIQUE (number),
    CONSTRAINT plant_number_positive CHECK (number > 0)
);

CREATE TABLE plant_image (
    plant_id UUID NOT NULL REFERENCES plant (id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    image_name VARCHAR(100) NOT NULL,
    PRIMARY KEY (plant_id, position)
);

CREATE TABLE plant_translation (
    plant_id UUID NOT NULL REFERENCES plant (id) ON DELETE CASCADE,
    language_code VARCHAR(2) NOT NULL,
    name VARCHAR(255) NOT NULL,
    passport TEXT,
    care TEXT,
    PRIMARY KEY (plant_id, language_code),
    CONSTRAINT plant_translation_language_check
        CHECK (language_code IN ('EN', 'DE', 'RU')),
    CONSTRAINT plant_translation_name_not_blank CHECK (length(trim(name)) > 0)
);

CREATE TABLE plant_care_entry (
    id UUID PRIMARY KEY,
    plant_id UUID NOT NULL REFERENCES plant (id) ON DELETE CASCADE,
    due_on DATE NOT NULL,
    kind VARCHAR(20) NOT NULL,
    done_on DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT plant_care_entry_kind_check
        CHECK (kind IN ('CHECK', 'WATER', 'SKIP', 'VISUAL', 'REPOT'))
);

CREATE INDEX plant_care_entry_due_on ON plant_care_entry (due_on, plant_id);

CREATE TABLE plant_care_entry_translation (
    entry_id UUID NOT NULL REFERENCES plant_care_entry (id) ON DELETE CASCADE,
    language_code VARCHAR(2) NOT NULL,
    location VARCHAR(255),
    action TEXT,
    precaution TEXT,
    note TEXT,
    PRIMARY KEY (entry_id, language_code),
    CONSTRAINT plant_care_entry_translation_language_check
        CHECK (language_code IN ('EN', 'DE', 'RU'))
);
