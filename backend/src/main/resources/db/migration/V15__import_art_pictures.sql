-- Ten famous pictures. The images named here ship under art-catalog/images,
-- see art-catalog/CREDITS.md for their sources.
INSERT INTO art_picture (id, year_label, image_name, created_at, updated_at) VALUES
    ('e825104f-6ba9-5f71-b1bc-95a5c08f7229', '1503–1519', '80919c8b-aa74-558e-8ec1-a173a29dc4eb.jpg', TIMESTAMPTZ '2026-12-01 18:10:01+00', TIMESTAMPTZ '2026-12-01 18:10:01+00'),
    ('ac65e06d-f5db-5cda-b3de-cba3a2e4cfc9', '1889', '7a63dbf9-dde9-511a-a72f-bc28627ebefd.jpg', TIMESTAMPTZ '2026-12-01 18:10:02+00', TIMESTAMPTZ '2026-12-01 18:10:02+00'),
    ('43453f34-2c0f-56f7-9ef4-616e24491bda', '1484–1486', 'c031fcca-075b-5717-9e28-049131b2ebe7.jpg', TIMESTAMPTZ '2026-12-01 18:10:03+00', TIMESTAMPTZ '2026-12-01 18:10:03+00'),
    ('043c126d-221f-5241-b348-ab7fffa33513', '1665', '7a1ebc8b-d810-5328-b6a8-8422d827bd1e.jpg', TIMESTAMPTZ '2026-12-01 18:10:04+00', TIMESTAMPTZ '2026-12-01 18:10:04+00'),
    ('8ea41f94-301e-5220-8adb-6639f8dcd3ce', '1642', '4c9f69a6-5852-5fad-b342-393f897ca0c8.jpg', TIMESTAMPTZ '2026-12-01 18:10:05+00', TIMESTAMPTZ '2026-12-01 18:10:05+00'),
    ('6502a747-c85e-5c53-b7e9-382fb86d4314', '1831', '59e3e535-b5aa-5219-9067-acb33ba27dd7.jpg', TIMESTAMPTZ '2026-12-01 18:10:06+00', TIMESTAMPTZ '2026-12-01 18:10:06+00'),
    ('3fe3a495-b7a4-5467-8416-a22a78b945ae', '1907–1908', 'b3088298-400a-53f8-8031-2d2f866c3555.jpg', TIMESTAMPTZ '2026-12-01 18:10:07+00', TIMESTAMPTZ '2026-12-01 18:10:07+00'),
    ('803e7009-ba70-5d13-8a67-2b3cb60873f2', '1893', '9415d8ee-fe1b-5f4f-ad81-c45b770fe055.jpg', TIMESTAMPTZ '2026-12-01 18:10:08+00', TIMESTAMPTZ '2026-12-01 18:10:08+00'),
    ('742adba8-ae21-5ca5-98ec-b3220ca56be9', '1656', 'd1948c29-3c78-5278-a012-2b81c4c399af.jpg', TIMESTAMPTZ '2026-12-01 18:10:09+00', TIMESTAMPTZ '2026-12-01 18:10:09+00'),
    ('254b221d-e4b8-51b2-a242-d147200cd133', '1830', '64fca66e-58f9-5b74-a792-a9c24c69a27d.jpg', TIMESTAMPTZ '2026-12-01 18:10:10+00', TIMESTAMPTZ '2026-12-01 18:10:10+00');

INSERT INTO art_picture_translation (picture_id, language_code, name, artist, info) VALUES
('e825104f-6ba9-5f71-b1bc-95a5c08f7229', 'EN', 'Mona Lisa', 'Leonardo da Vinci', $md$- **Technique:** oil on poplar panel, 77 × 53 cm
- **Museum:** Louvre, Paris

The portrait most likely shows Lisa Gherardini, the wife of the Florentine merchant Francesco del Giocondo. Leonardo worked on it for years and kept it until his death. The soft transitions between light and shadow, called *sfumato*, give the smile its famous ambiguity. The theft from the Louvre in 1911 made the picture world famous. It was found in Florence in 1913 and returned to Paris in 1914.$md$),
('e825104f-6ba9-5f71-b1bc-95a5c08f7229', 'DE', 'Mona Lisa', 'Leonardo da Vinci', $md$- **Technik:** Öl auf Pappelholz, 77 × 53 cm
- **Museum:** Louvre, Paris

Das Bildnis zeigt sehr wahrscheinlich Lisa Gherardini, die Frau des Florentiner Kaufmanns Francesco del Giocondo. Leonardo arbeitete jahrelang daran und behielt es bis zu seinem Tod. Die weichen Übergänge zwischen Licht und Schatten, das *Sfumato*, geben dem Lächeln seine berühmte Mehrdeutigkeit. Der Diebstahl aus dem Louvre 1911 machte das Bild weltberühmt. Es wurde 1913 in Florenz gefunden und kam 1914 nach Paris zurück.$md$),
('e825104f-6ba9-5f71-b1bc-95a5c08f7229', 'RU', 'Мона Лиза', 'Леонардо да Винчи', $md$- **Техника:** масло на тополёвой доске, 77 × 53 см
- **Музей:** Лувр, Париж

На портрете, скорее всего, изображена Лиза Герардини, жена флорентийского купца Франческо дель Джокондо. Леонардо работал над ним годами и хранил его до самой смерти. Мягкие переходы света и тени — *сфумато* — придают улыбке её знаменитую загадочность. Кража из Лувра в 1911 году сделала картину всемирно известной. Её нашли во Флоренции в 1913 году и вернули в Париж в 1914-м.$md$),

('ac65e06d-f5db-5cda-b3de-cba3a2e4cfc9', 'EN', 'The Starry Night', 'Vincent van Gogh', $md$- **Technique:** oil on canvas, 73.7 × 92.1 cm
- **Museum:** Museum of Modern Art, New York

Van Gogh painted the picture in June 1889 in the asylum of Saint-Rémy-de-Provence. It shows the view from his window before sunrise, with a village he added from memory. The swirling sky, the crescent moon and the dark cypress in the foreground turn a night landscape into pure movement.$md$),
('ac65e06d-f5db-5cda-b3de-cba3a2e4cfc9', 'DE', 'Die Sternennacht', 'Vincent van Gogh', $md$- **Technik:** Öl auf Leinwand, 73,7 × 92,1 cm
- **Museum:** Museum of Modern Art, New York

Van Gogh malte das Bild im Juni 1889 in der Heilanstalt von Saint-Rémy-de-Provence. Es zeigt den Blick aus seinem Fenster vor Sonnenaufgang, mit einem Dorf, das er aus der Erinnerung hinzufügte. Der wirbelnde Himmel, die Mondsichel und die dunkle Zypresse im Vordergrund machen aus einer Nachtlandschaft reine Bewegung.$md$),
('ac65e06d-f5db-5cda-b3de-cba3a2e4cfc9', 'RU', 'Звёздная ночь', 'Винсент ван Гог', $md$- **Техника:** холст, масло, 73,7 × 92,1 см
- **Музей:** Музей современного искусства, Нью-Йорк

Ван Гог написал картину в июне 1889 года в лечебнице Сен-Реми-де-Прованс. На ней вид из его окна перед рассветом и деревня, которую он добавил по памяти. Закрученное спиралями небо, полумесяц и тёмный кипарис на переднем плане превращают ночной пейзаж в чистое движение.$md$),

('43453f34-2c0f-56f7-9ef4-616e24491bda', 'EN', 'The Birth of Venus', 'Sandro Botticelli', $md$- **Technique:** tempera on canvas, 172.5 × 278.5 cm
- **Museum:** Uffizi Gallery, Florence

The goddess Venus, born from the sea, arrives at the shore on a shell. On the left the wind god Zephyr blows her towards land, on the right one of the Horae, the goddesses of the seasons, waits with a cloak. It was one of the first large paintings since antiquity to show a mythological nude, and it became a symbol of the Italian Renaissance.$md$),
('43453f34-2c0f-56f7-9ef4-616e24491bda', 'DE', 'Die Geburt der Venus', 'Sandro Botticelli', $md$- **Technik:** Tempera auf Leinwand, 172,5 × 278,5 cm
- **Museum:** Uffizien, Florenz

Die aus dem Meer geborene Göttin Venus landet auf einer Muschel am Ufer. Links bläst der Windgott Zephyr sie an Land, rechts wartet eine der Horen, der Göttinnen der Jahreszeiten, mit einem Mantel. Es war eines der ersten großen Gemälde seit der Antike, die einen mythologischen Akt zeigten, und wurde zum Sinnbild der italienischen Renaissance.$md$),
('43453f34-2c0f-56f7-9ef4-616e24491bda', 'RU', 'Рождение Венеры', 'Сандро Боттичелли', $md$- **Техника:** темпера на холсте, 172,5 × 278,5 см
- **Музей:** галерея Уффици, Флоренция

Богиня Венера, рождённая из моря, приплывает к берегу на раковине. Слева бог ветра Зефир гонит её к земле, справа её ждёт с плащом одна из Ор, богинь времён года. Это одна из первых со времён античности больших картин с мифологической обнажённой фигурой, и она стала символом итальянского Возрождения.$md$),

('043c126d-221f-5241-b348-ab7fffa33513', 'EN', 'Girl with a Pearl Earring', 'Johannes Vermeer', $md$- **Technique:** oil on canvas, 44.5 × 39 cm
- **Museum:** Mauritshuis, The Hague

The picture is not a portrait of a known person but a *tronie*, a Dutch study of a face, a type or an expression. A girl in an exotic turban turns towards the viewer over her shoulder. The large pearl is only a few strokes of paint, yet it shines like the real thing.$md$),
('043c126d-221f-5241-b348-ab7fffa33513', 'DE', 'Das Mädchen mit dem Perlenohrring', 'Johannes Vermeer', $md$- **Technik:** Öl auf Leinwand, 44,5 × 39 cm
- **Museum:** Mauritshuis, Den Haag

Das Bild ist kein Porträt einer bekannten Person, sondern eine *Tronie*, eine niederländische Studie eines Gesichts, eines Typs oder eines Ausdrucks. Ein Mädchen mit exotischem Turban wendet sich über die Schulter dem Betrachter zu. Die große Perle besteht nur aus wenigen Pinselstrichen und glänzt doch wie echt.$md$),
('043c126d-221f-5241-b348-ab7fffa33513', 'RU', 'Девушка с жемчужной серёжкой', 'Ян Вермеер', $md$- **Техника:** холст, масло, 44,5 × 39 см
- **Музей:** Маурицхёйс, Гаага

Это не портрет известного человека, а *трони* — голландский этюд лица, типажа или выражения. Девушка в экзотическом тюрбане оборачивается к зрителю через плечо. Крупная жемчужина написана всего несколькими мазками, но сияет как настоящая.$md$),

('8ea41f94-301e-5220-8adb-6639f8dcd3ce', 'EN', 'The Night Watch', 'Rembrandt van Rijn', $md$- **Technique:** oil on canvas, 379.5 × 453.5 cm
- **Museum:** Rijksmuseum, Amsterdam

The group portrait shows the militia company of Captain Frans Banninck Cocq moving out. Instead of a row of calm faces Rembrandt painted a scene full of motion, light and shadow. The picture is actually set in daylight. It got its name only later, when the varnish had darkened.$md$),
('8ea41f94-301e-5220-8adb-6639f8dcd3ce', 'DE', 'Die Nachtwache', 'Rembrandt van Rijn', $md$- **Technik:** Öl auf Leinwand, 379,5 × 453,5 cm
- **Museum:** Rijksmuseum, Amsterdam

Das Gruppenbild zeigt die Bürgerwehr des Hauptmanns Frans Banninck Cocq beim Ausrücken. Statt einer Reihe ruhiger Gesichter malte Rembrandt eine Szene voller Bewegung, Licht und Schatten. Eigentlich spielt das Bild bei Tag. Seinen Namen bekam es erst später, als der Firnis nachgedunkelt war.$md$),
('8ea41f94-301e-5220-8adb-6639f8dcd3ce', 'RU', 'Ночной дозор', 'Рембрандт ван Рейн', $md$- **Техника:** холст, масло, 379,5 × 453,5 см
- **Музей:** Рейксмюсеум, Амстердам

Групповой портрет показывает выступление стрелковой роты капитана Франса Баннинга Кока. Вместо ряда спокойных лиц Рембрандт написал сцену, полную движения, света и тени. На самом деле действие происходит днём. Своё название картина получила позже, когда потемнел лак.$md$),

('6502a747-c85e-5c53-b7e9-382fb86d4314', 'EN', 'The Great Wave off Kanagawa', 'Katsushika Hokusai', $md$- **Technique:** colour woodblock print, about 25.7 × 37.9 cm
- **Collections:** many prints, for example in the Metropolitan Museum of Art and the British Museum

The print belongs to the series *Thirty-six Views of Mount Fuji*. A giant wave towers over three boats, while the small Mount Fuji rests in the background. Hokusai used the new Prussian blue pigment. The image strongly influenced European artists of the 19th century.$md$),
('6502a747-c85e-5c53-b7e9-382fb86d4314', 'DE', 'Die große Welle vor Kanagawa', 'Katsushika Hokusai', $md$- **Technik:** Farbholzschnitt, etwa 25,7 × 37,9 cm
- **Sammlungen:** viele Abzüge, zum Beispiel im Metropolitan Museum of Art und im British Museum

Der Druck gehört zur Serie *36 Ansichten des Berges Fuji*. Eine riesige Welle türmt sich über drei Booten auf, während im Hintergrund klein der Fuji ruht. Hokusai verwendete das neue Pigment Preußischblau. Das Bild beeinflusste europäische Künstler des 19. Jahrhunderts stark.$md$),
('6502a747-c85e-5c53-b7e9-382fb86d4314', 'RU', 'Большая волна в Канагаве', 'Кацусика Хокусай', $md$- **Техника:** цветная гравюра на дереве, около 25,7 × 37,9 см
- **Собрания:** много оттисков, например в Метрополитен-музее и Британском музее

Гравюра входит в серию *«Тридцать шесть видов горы Фудзи»*. Гигантская волна нависает над тремя лодками, а на заднем плане спокойно стоит маленькая Фудзи. Хокусай использовал новый пигмент — берлинскую лазурь. Изображение сильно повлияло на европейских художников XIX века.$md$),

('3fe3a495-b7a4-5467-8416-a22a78b945ae', 'EN', 'The Kiss', 'Gustav Klimt', $md$- **Technique:** oil and gold leaf on canvas, 180 × 180 cm
- **Museum:** Belvedere, Vienna

A couple embraces on a flowering meadow, wrapped in robes of gold. The man's robe carries rectangles, the woman's dress circles and flowers. The painting is the high point of Klimt's "golden period". The Austrian state bought it in 1908, before it was even finished.$md$),
('3fe3a495-b7a4-5467-8416-a22a78b945ae', 'DE', 'Der Kuss', 'Gustav Klimt', $md$- **Technik:** Öl und Blattgold auf Leinwand, 180 × 180 cm
- **Museum:** Belvedere, Wien

Ein Paar umarmt sich auf einer blühenden Wiese, gehüllt in goldene Gewänder. Das Gewand des Mannes trägt Rechtecke, das Kleid der Frau Kreise und Blumen. Das Gemälde ist der Höhepunkt von Klimts „goldener Periode“. Der österreichische Staat kaufte es 1908, noch bevor es fertig war.$md$),
('3fe3a495-b7a4-5467-8416-a22a78b945ae', 'RU', 'Поцелуй', 'Густав Климт', $md$- **Техника:** холст, масло, сусальное золото, 180 × 180 см
- **Музей:** Бельведер, Вена

Пара обнимается на цветущем лугу, окутанная золотыми одеждами. На одежде мужчины — прямоугольники, на платье женщины — круги и цветы. Картина — вершина «золотого периода» Климта. Австрийское государство купило её в 1908 году, ещё до завершения.$md$),

('803e7009-ba70-5d13-8a67-2b3cb60873f2', 'EN', 'The Scream', 'Edvard Munch', $md$- **Technique:** tempera and crayon on cardboard, 91 × 73.5 cm
- **Museum:** National Museum, Oslo

A figure on a bridge holds its head under a blood-red sky. Munch described a walk at sunset when he felt "a great, infinite scream pass through nature". He made several versions as paintings, pastels and lithographs. The picture became the best-known image of modern anxiety.$md$),
('803e7009-ba70-5d13-8a67-2b3cb60873f2', 'DE', 'Der Schrei', 'Edvard Munch', $md$- **Technik:** Tempera und Kreide auf Karton, 91 × 73,5 cm
- **Museum:** Nationalmuseum, Oslo

Eine Gestalt auf einer Brücke hält sich unter einem blutroten Himmel den Kopf. Munch beschrieb einen Spaziergang bei Sonnenuntergang, bei dem er „einen großen, unendlichen Schrei durch die Natur“ gehen fühlte. Er schuf mehrere Fassungen als Gemälde, Pastelle und Lithografien. Das Bild wurde zum bekanntesten Sinnbild moderner Angst.$md$),
('803e7009-ba70-5d13-8a67-2b3cb60873f2', 'RU', 'Крик', 'Эдвард Мунк', $md$- **Техника:** темпера и мелок на картоне, 91 × 73,5 см
- **Музей:** Национальный музей, Осло

Фигура на мосту сжимает голову под кроваво-красным небом. Мунк описал прогулку на закате, когда почувствовал, как «бесконечный крик пронзает природу». Он создал несколько версий — живописные, пастельные и литографические. Картина стала самым известным образом тревоги современного человека.$md$),

('742adba8-ae21-5ca5-98ec-b3220ca56be9', 'EN', 'Las Meninas', 'Diego Velázquez', $md$- **Technique:** oil on canvas, 318 × 276 cm
- **Museum:** Prado, Madrid

At the centre stands the Infanta Margarita Theresa with her maids of honour, the *meninas*. On the left Velázquez paints himself at a large canvas. The king and queen appear only as a reflection in the mirror at the back, so the viewer seems to stand where they stand. Few paintings play with looking and being looked at this boldly.$md$),
('742adba8-ae21-5ca5-98ec-b3220ca56be9', 'DE', 'Las Meninas (Die Hoffräulein)', 'Diego Velázquez', $md$- **Technik:** Öl auf Leinwand, 318 × 276 cm
- **Museum:** Prado, Madrid

In der Mitte steht die Infantin Margarita Teresa mit ihren Hoffräulein, den *Meninas*. Links malt sich Velázquez selbst vor einer großen Leinwand. König und Königin erscheinen nur als Spiegelbild im Hintergrund, sodass der Betrachter an ihrer Stelle zu stehen scheint. Kaum ein Gemälde spielt so kühn mit Sehen und Gesehenwerden.$md$),
('742adba8-ae21-5ca5-98ec-b3220ca56be9', 'RU', 'Менины', 'Диего Веласкес', $md$- **Техника:** холст, масло, 318 × 276 см
- **Музей:** Прадо, Мадрид

В центре — инфанта Маргарита Тереза со своими фрейлинами, *менинами*. Слева Веласкес изобразил себя у большого холста. Король и королева видны лишь как отражение в зеркале на дальней стене, и зритель словно стоит на их месте. Мало какая картина так смело играет с тем, кто смотрит и на кого смотрят.$md$),

('254b221d-e4b8-51b2-a242-d147200cd133', 'EN', 'Liberty Leading the People', 'Eugène Delacroix', $md$- **Technique:** oil on canvas, 260 × 325 cm
- **Museum:** Louvre, Paris

The painting commemorates the July Revolution of 1830 in Paris, which overthrew King Charles X. Liberty, a woman with a Phrygian cap and the tricolour flag, leads people of all classes over a barricade. The figure is often seen as Marianne, the symbol of the French Republic.$md$),
('254b221d-e4b8-51b2-a242-d147200cd133', 'DE', 'Die Freiheit führt das Volk', 'Eugène Delacroix', $md$- **Technik:** Öl auf Leinwand, 260 × 325 cm
- **Museum:** Louvre, Paris

Das Gemälde erinnert an die Julirevolution 1830 in Paris, die König Karl X. stürzte. Die Freiheit, eine Frau mit phrygischer Mütze und der Trikolore, führt Menschen aller Stände über eine Barrikade. Die Figur gilt oft als Marianne, das Sinnbild der Französischen Republik.$md$),
('254b221d-e4b8-51b2-a242-d147200cd133', 'RU', 'Свобода, ведущая народ', 'Эжен Делакруа', $md$- **Техника:** холст, масло, 260 × 325 см
- **Музей:** Лувр, Париж

Картина посвящена Июльской революции 1830 года в Париже, свергнувшей короля Карла X. Свобода — женщина во фригийском колпаке и с трёхцветным флагом — ведёт через баррикаду людей всех сословий. В этой фигуре часто видят Марианну, символ Французской республики.$md$);
