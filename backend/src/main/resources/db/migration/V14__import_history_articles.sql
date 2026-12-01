-- Three starter articles about ancient Rome, Greece and Egypt.
-- Dates follow the conventional chronology of the standard reference works.
INSERT INTO history_article (id, created_at, updated_at) VALUES
    ('4d403f06-bae3-5acb-8cd0-097f35ee298f', TIMESTAMPTZ '2026-12-01 18:00:01+00', TIMESTAMPTZ '2026-12-01 18:00:01+00'),
    ('2d671ad6-d40e-5454-8f46-90784962f956', TIMESTAMPTZ '2026-12-01 18:00:02+00', TIMESTAMPTZ '2026-12-01 18:00:02+00'),
    ('d984b655-d683-51b3-8764-836c40663559', TIMESTAMPTZ '2026-12-01 18:00:03+00', TIMESTAMPTZ '2026-12-01 18:00:03+00');

INSERT INTO history_article_translation (article_id, language_code, title, info, description) VALUES
('4d403f06-bae3-5acb-8cd0-097f35ee298f', 'EN', 'Ancient Rome', $md$| Fact | Detail |
| --- | --- |
| Founded | 753 BC, according to legend by Romulus |
| Republic | 509–27 BC |
| Empire | from 27 BC, the West until AD 476, the East until 1453 |
| Greatest extent | about 5 million km² under Trajan, AD 117 |
| Languages | Latin, and Greek in the East |$md$, $md$Rome grew from a small settlement on the Tiber into the power that ruled the whole Mediterranean. After the last king was expelled in 509 BC, two consuls elected every year and the Senate governed the Republic. The wars against Carthage (264–146 BC) made Rome master of the western Mediterranean.

Civil wars ended the Republic. In 27 BC Octavian received the title Augustus and became the first emperor. Two centuries of relative peace followed, the *Pax Romana*, with trade, roads and cities across three continents.

Rome left Europe its law, the Latin language that became Italian, Spanish, French and Romanian, the Julian calendar, concrete, aqueducts and roads. The Western Empire ended in AD 476, when Odoacer deposed the last emperor, Romulus Augustulus. The Eastern Empire, Byzantium, lasted until the Ottomans took Constantinople in 1453.$md$),
('4d403f06-bae3-5acb-8cd0-097f35ee298f', 'DE', 'Antikes Rom', $md$| Fakt | Angabe |
| --- | --- |
| Gründung | 753 v. Chr., der Sage nach durch Romulus |
| Republik | 509–27 v. Chr. |
| Kaiserzeit | ab 27 v. Chr., der Westen bis 476 n. Chr., der Osten bis 1453 |
| Größte Ausdehnung | etwa 5 Millionen km² unter Trajan, 117 n. Chr. |
| Sprachen | Latein, im Osten Griechisch |$md$, $md$Rom wuchs von einer kleinen Siedlung am Tiber zur Macht, die das ganze Mittelmeer beherrschte. Nach der Vertreibung des letzten Königs 509 v. Chr. regierten zwei jährlich gewählte Konsuln und der Senat die Republik. Die Kriege gegen Karthago (264–146 v. Chr.) machten Rom zum Herrn des westlichen Mittelmeers.

Bürgerkriege beendeten die Republik. 27 v. Chr. erhielt Octavian den Titel Augustus und wurde der erste Kaiser. Es folgten zwei Jahrhunderte relativen Friedens, die *Pax Romana*, mit Handel, Straßen und Städten auf drei Kontinenten.

Rom hinterließ Europa sein Recht, die lateinische Sprache, aus der Italienisch, Spanisch, Französisch und Rumänisch wurden, den julianischen Kalender, Beton, Aquädukte und Straßen. Das Weströmische Reich endete 476 n. Chr., als Odoaker den letzten Kaiser Romulus Augustulus absetzte. Das Oströmische Reich, Byzanz, bestand, bis die Osmanen 1453 Konstantinopel eroberten.$md$),
('4d403f06-bae3-5acb-8cd0-097f35ee298f', 'RU', 'Древний Рим', $md$| Факт | Сведения |
| --- | --- |
| Основание | 753 до н. э., по легенде — Ромулом |
| Республика | 509–27 до н. э. |
| Империя | с 27 до н. э., Запад — до 476 н. э., Восток — до 1453 |
| Наибольшая площадь | около 5 млн км² при Траяне, 117 н. э. |
| Языки | латынь, на Востоке — греческий |$md$, $md$Рим вырос из маленького поселения на Тибре в державу, которая правила всем Средиземноморьем. После изгнания последнего царя в 509 году до н. э. республикой управляли два ежегодно избираемых консула и сенат. Войны с Карфагеном (264–146 до н. э.) сделали Рим хозяином западного Средиземноморья.

Гражданские войны положили конец республике. В 27 году до н. э. Октавиан получил титул «Август» и стал первым императором. За этим последовали два века относительного мира — *Pax Romana* — с торговлей, дорогами и городами на трёх континентах.

Рим оставил Европе право, латынь, из которой выросли итальянский, испанский, французский и румынский языки, юлианский календарь, бетон, акведуки и дороги. Западная Римская империя пала в 476 году, когда Одоакр низложил последнего императора Ромула Августула. Восточная, Византия, просуществовала до взятия Константинополя османами в 1453 году.$md$),
('2d671ad6-d40e-5454-8f46-90784962f956', 'EN', 'Ancient Greece', $md$| Fact | Detail |
| --- | --- |
| First Olympic Games | 776 BC |
| Democracy in Athens | reforms of Cleisthenes, 508/507 BC |
| Persian Wars | 490–479 BC: Marathon, Thermopylae, Salamis |
| Peloponnesian War | 431–404 BC, Athens against Sparta |
| Alexander the Great | king 336–323 BC |
| Roman conquest | 146 BC, destruction of Corinth |$md$, $md$Ancient Greece was never one state. It was hundreds of city-states, the *poleis*, that shared a language, the same gods and the Olympic Games. Athens developed democracy, in which every free male citizen could vote in the assembly. Sparta built a state around its army.

The Greeks defeated the Persian Empire at Marathon in 490 BC and at Salamis in 480 BC. In the following decades Athens built the Parthenon (447–432 BC) and saw the plays of Aeschylus, Sophocles and Euripides. The long war between Athens and Sparta weakened both.

Greek thinkers laid foundations that still carry weight: philosophy with Socrates, Plato and Aristotle, history with Herodotus and Thucydides, geometry with Euclid. Alexander the Great carried Greek culture as far as Egypt and India. Rome conquered Greece in 146 BC but adopted its art, gods and learning.$md$),
('2d671ad6-d40e-5454-8f46-90784962f956', 'DE', 'Antikes Griechenland', $md$| Fakt | Angabe |
| --- | --- |
| Erste Olympische Spiele | 776 v. Chr. |
| Demokratie in Athen | Reformen des Kleisthenes, 508/507 v. Chr. |
| Perserkriege | 490–479 v. Chr.: Marathon, Thermopylen, Salamis |
| Peloponnesischer Krieg | 431–404 v. Chr., Athen gegen Sparta |
| Alexander der Große | König 336–323 v. Chr. |
| Römische Eroberung | 146 v. Chr., Zerstörung Korinths |$md$, $md$Das antike Griechenland war nie ein einzelner Staat. Es bestand aus Hunderten Stadtstaaten, den *Poleis*, die eine Sprache, dieselben Götter und die Olympischen Spiele teilten. Athen entwickelte die Demokratie, in der jeder freie männliche Bürger in der Volksversammlung abstimmen durfte. Sparta baute seinen Staat um das Heer herum.

Die Griechen besiegten das Perserreich 490 v. Chr. bei Marathon und 480 v. Chr. bei Salamis. In den Jahrzehnten danach baute Athen den Parthenon (447–432 v. Chr.), und auf seinen Bühnen wurden die Stücke von Aischylos, Sophokles und Euripides uraufgeführt. Der lange Krieg zwischen Athen und Sparta schwächte beide.

Griechische Denker legten Grundlagen, die bis heute tragen: die Philosophie mit Sokrates, Platon und Aristoteles, die Geschichtsschreibung mit Herodot und Thukydides, die Geometrie mit Euklid. Alexander der Große trug die griechische Kultur bis nach Ägypten und Indien. Rom eroberte Griechenland 146 v. Chr., übernahm aber seine Kunst, seine Götter und seine Wissenschaft.$md$),
('2d671ad6-d40e-5454-8f46-90784962f956', 'RU', 'Древняя Греция', $md$| Факт | Сведения |
| --- | --- |
| Первые Олимпийские игры | 776 до н. э. |
| Демократия в Афинах | реформы Клисфена, 508/507 до н. э. |
| Греко-персидские войны | 490–479 до н. э.: Марафон, Фермопилы, Саламин |
| Пелопоннесская война | 431–404 до н. э., Афины против Спарты |
| Александр Македонский | царь в 336–323 до н. э. |
| Римское завоевание | 146 до н. э., разрушение Коринфа |$md$, $md$Древняя Греция никогда не была единым государством. Это сотни городов-государств — *полисов*, — которых объединяли язык, общие боги и Олимпийские игры. В Афинах возникла демократия: каждый свободный гражданин-мужчина мог голосовать в народном собрании. Спарта построила государство вокруг своего войска.

Греки разбили Персидскую державу при Марафоне в 490 году до н. э. и при Саламине в 480 году до н. э. В следующие десятилетия Афины построили Парфенон (447–432 до н. э.), а на их сцене ставились пьесы Эсхила, Софокла и Еврипида. Долгая война Афин и Спарты ослабила обе стороны.

Греческие мыслители заложили основы, которые действуют до сих пор: философию — Сократ, Платон и Аристотель, историю — Геродот и Фукидид, геометрию — Евклид. Александр Македонский распространил греческую культуру до Египта и Индии. Рим завоевал Грецию в 146 году до н. э., но перенял её искусство, богов и науку.$md$),
('d984b655-d683-51b3-8764-836c40663559', 'EN', 'Ancient Egypt', $md$| Fact | Detail |
| --- | --- |
| Unification | about 3100 BC, under King Narmer |
| Old Kingdom | about 2686–2181 BC, the age of the pyramids |
| Great Pyramid of Giza | about 2560 BC, for Pharaoh Khufu |
| New Kingdom | about 1550–1069 BC |
| Writing | hieroglyphs, deciphered by Champollion in 1822 |
| End | 30 BC, death of Cleopatra VII, Egypt becomes a Roman province |$md$, $md$Ancient Egypt lived from the Nile. Every summer the river flooded and left fertile black mud on the fields, so the Egyptians called their land *Kemet*, "the black land". The rhythm of the flood gave them a calendar of 365 days.

The pharaoh was both king and god. In the Old Kingdom the pharaohs built the pyramids of Giza as their tombs. The Great Pyramid of Khufu was the tallest building made by people for about 3,800 years. Belief in life after death led to mummification and to tombs filled with goods for the next world.

In the New Kingdom Egypt was an empire that reached from Nubia to Syria. Its best-known rulers come from this time: Hatshepsut, Akhenaten, Tutankhamun, whose almost untouched tomb Howard Carter found in 1922, and Ramesses II. Alexander the Great took Egypt in 332 BC, and his general Ptolemy founded the last dynasty. It ended with Cleopatra VII in 30 BC.

The Rosetta Stone, found in 1799, carries the same decree in hieroglyphs, demotic script and Greek. With it Jean-François Champollion deciphered the hieroglyphs in 1822.$md$),
('d984b655-d683-51b3-8764-836c40663559', 'DE', 'Altes Ägypten', $md$| Fakt | Angabe |
| --- | --- |
| Reichseinigung | um 3100 v. Chr., unter König Narmer |
| Altes Reich | um 2686–2181 v. Chr., die Zeit der Pyramiden |
| Cheops-Pyramide in Gizeh | um 2560 v. Chr., für Pharao Cheops |
| Neues Reich | um 1550–1069 v. Chr. |
| Schrift | Hieroglyphen, 1822 von Champollion entziffert |
| Ende | 30 v. Chr., Tod Kleopatras VII., Ägypten wird römische Provinz |$md$, $md$Das Alte Ägypten lebte vom Nil. Jeden Sommer trat der Fluss über die Ufer und ließ fruchtbaren schwarzen Schlamm auf den Feldern zurück. Deshalb nannten die Ägypter ihr Land *Kemet*, „das schwarze Land“. Der Rhythmus der Flut gab ihnen einen Kalender mit 365 Tagen.

Der Pharao war König und Gott zugleich. Im Alten Reich bauten die Pharaonen die Pyramiden von Gizeh als ihre Gräber. Die Cheops-Pyramide war etwa 3800 Jahre lang das höchste von Menschen errichtete Bauwerk. Der Glaube an ein Leben nach dem Tod führte zur Mumifizierung und zu Gräbern voller Beigaben für das Jenseits.

Im Neuen Reich war Ägypten ein Großreich von Nubien bis Syrien. Aus dieser Zeit stammen seine bekanntesten Herrscher: Hatschepsut, Echnaton, Tutanchamun, dessen fast unberührtes Grab Howard Carter 1922 fand, und Ramses II. Alexander der Große nahm Ägypten 332 v. Chr. ein, und sein General Ptolemaios gründete die letzte Dynastie. Sie endete 30 v. Chr. mit Kleopatra VII.

Der 1799 gefundene Stein von Rosette trägt denselben Erlass in Hieroglyphen, demotischer Schrift und Griechisch. Mit seiner Hilfe entzifferte Jean-François Champollion 1822 die Hieroglyphen.$md$),
('d984b655-d683-51b3-8764-836c40663559', 'RU', 'Древний Египет', $md$| Факт | Сведения |
| --- | --- |
| Объединение | около 3100 до н. э., при царе Нармере |
| Древнее царство | около 2686–2181 до н. э., эпоха пирамид |
| Пирамида Хеопса в Гизе | около 2560 до н. э., для фараона Хеопса |
| Новое царство | около 1550–1069 до н. э. |
| Письменность | иероглифы, расшифрованы Шампольоном в 1822 году |
| Конец | 30 до н. э., смерть Клеопатры VII, Египет становится римской провинцией |$md$, $md$Древний Египет жил Нилом. Каждое лето река разливалась и оставляла на полях плодородный чёрный ил, поэтому египтяне называли свою страну *Кемет* — «чёрная земля». Ритм разливов дал им календарь из 365 дней.

Фараон был одновременно царём и богом. В эпоху Древнего царства фараоны построили пирамиды Гизы как свои гробницы. Пирамида Хеопса около 3800 лет оставалась самым высоким сооружением, созданным людьми. Вера в загробную жизнь привела к мумификации и к гробницам, полным вещей для иного мира.

В эпоху Нового царства Египет был державой от Нубии до Сирии. К этому времени относятся самые известные правители: Хатшепсут, Эхнатон, Тутанхамон, почти нетронутую гробницу которого Говард Картер нашёл в 1922 году, и Рамсес II. Александр Македонский занял Египет в 332 году до н. э., а его полководец Птолемей основал последнюю династию. Её последней правительницей была Клеопатра VII, умершая в 30 году до н. э.

Розеттский камень, найденный в 1799 году, содержит один и тот же указ иероглифами, демотическим письмом и по-гречески. С его помощью Жан-Франсуа Шампольон в 1822 году расшифровал иероглифы.$md$);
