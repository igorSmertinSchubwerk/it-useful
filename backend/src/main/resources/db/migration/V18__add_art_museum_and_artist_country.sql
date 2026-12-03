ALTER TABLE art_picture_translation
    ADD COLUMN museum VARCHAR(255),
    ADD COLUMN artist_country VARCHAR(100);

-- The museum and the artist's country of the ten imported pictures. A picture
-- that was deleted, or whose values were set by hand, keeps its state.
UPDATE art_picture_translation AS text
SET museum = imported.museum, artist_country = imported.country
FROM (VALUES
    ('e825104f-6ba9-5f71-b1bc-95a5c08f7229'::uuid, 'EN', 'Louvre, Paris', 'Italy'),
    ('e825104f-6ba9-5f71-b1bc-95a5c08f7229'::uuid, 'DE', 'Louvre, Paris', 'Italien'),
    ('e825104f-6ba9-5f71-b1bc-95a5c08f7229'::uuid, 'RU', 'Лувр, Париж', 'Италия'),
    ('ac65e06d-f5db-5cda-b3de-cba3a2e4cfc9'::uuid, 'EN', 'Museum of Modern Art, New York', 'Netherlands'),
    ('ac65e06d-f5db-5cda-b3de-cba3a2e4cfc9'::uuid, 'DE', 'Museum of Modern Art, New York', 'Niederlande'),
    ('ac65e06d-f5db-5cda-b3de-cba3a2e4cfc9'::uuid, 'RU', 'Музей современного искусства, Нью-Йорк', 'Нидерланды'),
    ('43453f34-2c0f-56f7-9ef4-616e24491bda'::uuid, 'EN', 'Uffizi Gallery, Florence', 'Italy'),
    ('43453f34-2c0f-56f7-9ef4-616e24491bda'::uuid, 'DE', 'Uffizien, Florenz', 'Italien'),
    ('43453f34-2c0f-56f7-9ef4-616e24491bda'::uuid, 'RU', 'Галерея Уффици, Флоренция', 'Италия'),
    ('043c126d-221f-5241-b348-ab7fffa33513'::uuid, 'EN', 'Mauritshuis, The Hague', 'Netherlands'),
    ('043c126d-221f-5241-b348-ab7fffa33513'::uuid, 'DE', 'Mauritshuis, Den Haag', 'Niederlande'),
    ('043c126d-221f-5241-b348-ab7fffa33513'::uuid, 'RU', 'Маурицхёйс, Гаага', 'Нидерланды'),
    ('8ea41f94-301e-5220-8adb-6639f8dcd3ce'::uuid, 'EN', 'Rijksmuseum, Amsterdam', 'Netherlands'),
    ('8ea41f94-301e-5220-8adb-6639f8dcd3ce'::uuid, 'DE', 'Rijksmuseum, Amsterdam', 'Niederlande'),
    ('8ea41f94-301e-5220-8adb-6639f8dcd3ce'::uuid, 'RU', 'Рейксмюсеум, Амстердам', 'Нидерланды'),
    ('6502a747-c85e-5c53-b7e9-382fb86d4314'::uuid, 'EN', 'Metropolitan Museum of Art, New York, and others', 'Japan'),
    ('6502a747-c85e-5c53-b7e9-382fb86d4314'::uuid, 'DE', 'Metropolitan Museum of Art, New York, und weitere', 'Japan'),
    ('6502a747-c85e-5c53-b7e9-382fb86d4314'::uuid, 'RU', 'Метрополитен-музей, Нью-Йорк, и другие', 'Япония'),
    ('3fe3a495-b7a4-5467-8416-a22a78b945ae'::uuid, 'EN', 'Belvedere, Vienna', 'Austria'),
    ('3fe3a495-b7a4-5467-8416-a22a78b945ae'::uuid, 'DE', 'Belvedere, Wien', 'Österreich'),
    ('3fe3a495-b7a4-5467-8416-a22a78b945ae'::uuid, 'RU', 'Бельведер, Вена', 'Австрия'),
    ('803e7009-ba70-5d13-8a67-2b3cb60873f2'::uuid, 'EN', 'National Museum, Oslo', 'Norway'),
    ('803e7009-ba70-5d13-8a67-2b3cb60873f2'::uuid, 'DE', 'Nationalmuseum, Oslo', 'Norwegen'),
    ('803e7009-ba70-5d13-8a67-2b3cb60873f2'::uuid, 'RU', 'Национальный музей, Осло', 'Норвегия'),
    ('742adba8-ae21-5ca5-98ec-b3220ca56be9'::uuid, 'EN', 'Prado, Madrid', 'Spain'),
    ('742adba8-ae21-5ca5-98ec-b3220ca56be9'::uuid, 'DE', 'Prado, Madrid', 'Spanien'),
    ('742adba8-ae21-5ca5-98ec-b3220ca56be9'::uuid, 'RU', 'Прадо, Мадрид', 'Испания'),
    ('254b221d-e4b8-51b2-a242-d147200cd133'::uuid, 'EN', 'Louvre, Paris', 'France'),
    ('254b221d-e4b8-51b2-a242-d147200cd133'::uuid, 'DE', 'Louvre, Paris', 'Frankreich'),
    ('254b221d-e4b8-51b2-a242-d147200cd133'::uuid, 'RU', 'Лувр, Париж', 'Франция')
) AS imported (picture_id, language_code, museum, country)
WHERE text.picture_id = imported.picture_id
    AND text.language_code = imported.language_code;
