-- The 22 house plants of the passports from 22.11.2026 and their care calendar until 30.12.2026.

-- The photos named in plant_image ship under plant-catalog/images.

INSERT INTO plant (id, number, latin_name, created_at, updated_at) VALUES
    ('f9e1b860-1f50-5290-a969-369a8d7f50ed', 1, 'Phalaenopsis', TIMESTAMPTZ '2026-12-03 12:00:01+00', TIMESTAMPTZ '2026-12-03 12:00:01+00'),
    ('e4573086-0487-54b6-87bd-4e255e5cbd0e', 2, 'Dracaena fragrans', TIMESTAMPTZ '2026-12-03 12:00:02+00', TIMESTAMPTZ '2026-12-03 12:00:02+00'),
    ('12f17b4c-7da6-5fea-a2f7-e150907bef66', 3, 'Citrus japonica', TIMESTAMPTZ '2026-12-03 12:00:03+00', TIMESTAMPTZ '2026-12-03 12:00:03+00'),
    ('44b51388-e1c3-5559-899d-01e86d9a6fe5', 4, 'Monstera deliciosa', TIMESTAMPTZ '2026-12-03 12:00:04+00', TIMESTAMPTZ '2026-12-03 12:00:04+00'),
    ('a9887e2d-5ffa-5c47-b167-4b67a5745ff0', 5, 'Hippeastrum', TIMESTAMPTZ '2026-12-03 12:00:05+00', TIMESTAMPTZ '2026-12-03 12:00:05+00'),
    ('930197fd-0a8d-5b47-b250-f4f834c0f2f7', 6, 'Hippeastrum', TIMESTAMPTZ '2026-12-03 12:00:06+00', TIMESTAMPTZ '2026-12-03 12:00:06+00'),
    ('acf7c439-fa4c-5d63-993a-2a71fc7f126e', 7, 'Phalaenopsis', TIMESTAMPTZ '2026-12-03 12:00:07+00', TIMESTAMPTZ '2026-12-03 12:00:07+00'),
    ('d9385519-3c7f-5563-8daa-42a6c92161bb', 8, 'Chrysanthemum indicum', TIMESTAMPTZ '2026-12-03 12:00:08+00', TIMESTAMPTZ '2026-12-03 12:00:08+00'),
    ('6023d9d5-0258-5389-bd14-66a0bf9bf431', 9, 'Canna sp.', TIMESTAMPTZ '2026-12-03 12:00:09+00', TIMESTAMPTZ '2026-12-03 12:00:09+00'),
    ('a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', 10, NULL, TIMESTAMPTZ '2026-12-03 12:00:10+00', TIMESTAMPTZ '2026-12-03 12:00:10+00'),
    ('fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', 11, 'Spathiphyllum sp.', TIMESTAMPTZ '2026-12-03 12:00:11+00', TIMESTAMPTZ '2026-12-03 12:00:11+00'),
    ('45052e60-568b-5b0e-9a4c-7f94c515d355', 12, 'Ficus benjamina', TIMESTAMPTZ '2026-12-03 12:00:12+00', TIMESTAMPTZ '2026-12-03 12:00:12+00'),
    ('8f840e95-45b5-5713-b306-e900ae01113e', 13, 'Philodendron cf. erubescens', TIMESTAMPTZ '2026-12-03 12:00:13+00', TIMESTAMPTZ '2026-12-03 12:00:13+00'),
    ('6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', 14, 'Ficus elastica', TIMESTAMPTZ '2026-12-03 12:00:14+00', TIMESTAMPTZ '2026-12-03 12:00:14+00'),
    ('21502ac5-7484-5d67-b357-84fa26655d52', 15, 'Ficus microcarpa ''Ginseng''', TIMESTAMPTZ '2026-12-03 12:00:15+00', TIMESTAMPTZ '2026-12-03 12:00:15+00'),
    ('84fafe5f-36a8-5130-8559-9fe8322d02f3', 16, 'Mammillaria sp.', TIMESTAMPTZ '2026-12-03 12:00:16+00', TIMESTAMPTZ '2026-12-03 12:00:16+00'),
    ('985c76ca-5574-595d-b9a6-f451f857865f', 17, 'Epipremnum aureum', TIMESTAMPTZ '2026-12-03 12:00:17+00', TIMESTAMPTZ '2026-12-03 12:00:17+00'),
    ('bfaab70a-a4e0-55fb-be13-29b014309375', 18, 'Hatiora cf. salicornioides', TIMESTAMPTZ '2026-12-03 12:00:18+00', TIMESTAMPTZ '2026-12-03 12:00:18+00'),
    ('db2c9185-0e17-502f-8b32-934793e9811f', 19, 'Kalanchoe cf. blossfeldiana', TIMESTAMPTZ '2026-12-03 12:00:19+00', TIMESTAMPTZ '2026-12-03 12:00:19+00'),
    ('f8b7a552-97ae-5cbf-8eba-2f56d5f2794f', 20, 'Kalanchoe cf. blossfeldiana', TIMESTAMPTZ '2026-12-03 12:00:20+00', TIMESTAMPTZ '2026-12-03 12:00:20+00'),
    ('2b3ee159-261a-54e1-819c-2dd266bd8cfc', 21, 'Phalaenopsis', TIMESTAMPTZ '2026-12-03 12:00:21+00', TIMESTAMPTZ '2026-12-03 12:00:21+00'),
    ('8a42cd3c-b6f2-5c7e-a964-1380a457930c', 22, 'Phalaenopsis', TIMESTAMPTZ '2026-12-03 12:00:22+00', TIMESTAMPTZ '2026-12-03 12:00:22+00');

INSERT INTO plant_image (plant_id, position, image_name) VALUES
    ('f9e1b860-1f50-5290-a969-369a8d7f50ed', 0, '1591a216-0117-5413-a694-780069930cb4.jpg'),
    ('f9e1b860-1f50-5290-a969-369a8d7f50ed', 1, '75897a66-d7c4-5cae-9413-06b8bbf66a29.jpg'),
    ('e4573086-0487-54b6-87bd-4e255e5cbd0e', 0, '058315da-4b44-5374-8642-fe3a927e2019.jpg'),
    ('e4573086-0487-54b6-87bd-4e255e5cbd0e', 1, '0e5183f8-860f-5d5f-b3e7-0ded054dc5f5.jpg'),
    ('12f17b4c-7da6-5fea-a2f7-e150907bef66', 0, '671a11b6-6199-5d0c-9922-808f784130f1.jpg'),
    ('12f17b4c-7da6-5fea-a2f7-e150907bef66', 1, 'e107f208-4c06-5022-9848-559239b11894.jpg'),
    ('44b51388-e1c3-5559-899d-01e86d9a6fe5', 0, '18ffa9de-b33f-57a4-8cce-271e8e908cf8.jpg'),
    ('44b51388-e1c3-5559-899d-01e86d9a6fe5', 1, 'a01ab466-8ebe-5332-b4ca-1f486a5b8333.jpg'),
    ('a9887e2d-5ffa-5c47-b167-4b67a5745ff0', 0, '13d55aa0-6f7b-5868-8f8f-346d1e7ee041.jpg'),
    ('a9887e2d-5ffa-5c47-b167-4b67a5745ff0', 1, '6d28aacf-133d-5270-a9fb-9ecf0e704a2d.jpg'),
    ('930197fd-0a8d-5b47-b250-f4f834c0f2f7', 0, '02864208-81fd-5a72-aedb-2103910051f0.jpg'),
    ('930197fd-0a8d-5b47-b250-f4f834c0f2f7', 1, '85a92f27-eb19-50bd-a490-caa9e6cc7359.jpg'),
    ('acf7c439-fa4c-5d63-993a-2a71fc7f126e', 0, '44ee76b3-2de8-5cf2-8250-9414ce467005.jpg'),
    ('acf7c439-fa4c-5d63-993a-2a71fc7f126e', 1, 'cbbe9be2-a57d-579b-981b-0ab619476637.jpg'),
    ('d9385519-3c7f-5563-8daa-42a6c92161bb', 0, 'd591ac7b-352f-5357-889f-ef8f7079c56b.jpg'),
    ('d9385519-3c7f-5563-8daa-42a6c92161bb', 1, '11957bd5-9e3d-55f5-acc7-7cec2fc30376.jpg'),
    ('6023d9d5-0258-5389-bd14-66a0bf9bf431', 0, '620bb1c3-20fc-54a5-a697-c2249a947853.jpg'),
    ('6023d9d5-0258-5389-bd14-66a0bf9bf431', 1, '390e2534-3b1c-5e82-b524-100368a83fa5.jpg'),
    ('a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', 0, '03486e7d-e9f5-50a4-8a74-3389ce39169b.jpg'),
    ('a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', 1, 'fb439abc-cc26-5e82-98d0-dcef6f8b4d3e.jpg'),
    ('fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', 0, 'ea053570-f5ab-5b41-b140-3c34ccf12cff.jpg'),
    ('fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', 1, '6a2d7201-2275-50c7-a5a4-b3baed7b25ca.jpg'),
    ('45052e60-568b-5b0e-9a4c-7f94c515d355', 0, 'd46a06ae-e64f-5d01-81fd-b7829853f754.jpg'),
    ('45052e60-568b-5b0e-9a4c-7f94c515d355', 1, '935026cd-ce48-5ba4-a8fd-137671bb0bee.jpg'),
    ('8f840e95-45b5-5713-b306-e900ae01113e', 0, '8ad2cb9e-3189-5fc2-a1a2-c07aeb4f782c.jpg'),
    ('8f840e95-45b5-5713-b306-e900ae01113e', 1, 'b900c6c4-a204-592f-8e2b-e56d16a74106.jpg'),
    ('6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', 0, '0b747f9c-52ed-5720-ba9a-d55722210ff3.jpg'),
    ('6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', 1, '59038a6c-0eb2-56b8-a780-9ee8f3c72244.jpg'),
    ('21502ac5-7484-5d67-b357-84fa26655d52', 0, '86f60086-5451-51d1-8799-f50ce7955bea.jpg'),
    ('21502ac5-7484-5d67-b357-84fa26655d52', 1, 'a65ee75e-4128-58a4-b666-14b03dda2871.jpg'),
    ('84fafe5f-36a8-5130-8559-9fe8322d02f3', 0, '8b68ace6-f971-5fd4-93e7-1311de169b92.jpg'),
    ('84fafe5f-36a8-5130-8559-9fe8322d02f3', 1, '5e59ec31-c792-5603-9e57-bc5011d2526b.jpg'),
    ('985c76ca-5574-595d-b9a6-f451f857865f', 0, '09c9352d-1f42-5669-bc84-2e815d51deda.jpg'),
    ('985c76ca-5574-595d-b9a6-f451f857865f', 1, 'd6f541f3-1b66-595c-a00f-5f1f1e73537f.jpg'),
    ('bfaab70a-a4e0-55fb-be13-29b014309375', 0, '23063934-e44f-5b6d-9a66-7af87bc7cd85.jpg'),
    ('bfaab70a-a4e0-55fb-be13-29b014309375', 1, '23507ea1-322d-5fc1-bb28-f015afad01b4.jpg'),
    ('db2c9185-0e17-502f-8b32-934793e9811f', 0, '47010263-a731-5f03-9a6a-105cf706a4b6.jpg'),
    ('db2c9185-0e17-502f-8b32-934793e9811f', 1, 'cff8475b-ce8b-5222-89f1-e751ff475df2.jpg'),
    ('f8b7a552-97ae-5cbf-8eba-2f56d5f2794f', 0, 'b7d9d06a-e939-5570-af81-a3ed99934dba.jpg'),
    ('f8b7a552-97ae-5cbf-8eba-2f56d5f2794f', 1, '8e83e3b7-0b3b-59e8-a4e8-d2ca352c6768.jpg'),
    ('2b3ee159-261a-54e1-819c-2dd266bd8cfc', 0, '293a064d-10e5-5a7c-8a39-3356265840ea.jpg'),
    ('2b3ee159-261a-54e1-819c-2dd266bd8cfc', 1, 'fc1b6639-fe16-542b-acff-bb28e1e9a5a2.jpg'),
    ('8a42cd3c-b6f2-5c7e-a964-1380a457930c', 0, 'cc1246c5-2080-5e40-9611-770a716110db.jpg'),
    ('8a42cd3c-b6f2-5c7e-a964-1380a457930c', 1, 'd7306135-3e88-56cd-a980-c0c4194817cc.jpg');

INSERT INTO plant_translation (plant_id, language_code, name, passport, care) VALUES
('f9e1b860-1f50-5290-a969-369a8d7f50ed', 'EN', 'Phalaenopsis orchid (repotted)', $md$**Identification:** Phalaenopsis hybrid. Group identified, cultivar unknown · **Inspection:** 22.11.2026

### What this plant is
A tropical epiphytic orchid. The roots breathe in coarse bark rather than ordinary soil. In a clear pot, the state of the roots tells you more than a dry surface.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Living room, right-hand windowsill. Keep it from touching the cold glass and out of the direct hot airflow from the radiator. |
| Observations | A previously repotted orchid that is recovering, with no reliable signs that it urgently needs repotting again. The inspection describes its history only briefly. |
| Soil and drainage | Check the bark and roots. Drainage: there is an inner pot. |
| Assessment / risks | The archived photo series gives no grounds to claim that the roots are diseased. The condition after the earlier repotting has to be confirmed with fresh photos. |

### Already done
Keep conditions stable and do not handle the roots again unless necessary.

### Recommended improvements
Do not replace the bark again unless it shows signs of breaking down. At the next inspection, check the pot walls, the roots and the crown (growing point). Do not let water collect in the cachepot.

**Repotting:** Do not plan it now

### Care updates
- 17.11.2026: last actual watering recorded in the photo notes sheet.
- 01.12.2026: moisture check — the substrate was still moist, so watering was skipped. Recheck in a few days rather than on a fixed schedule: next check 05.12.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 20–27 °C in summer, 18–23 °C in winter, away from cold glass and draughts. |
| Air humidity | 45–65%. At higher humidity, air circulation is especially important. |
| Light | Bright indirect light. In weak winter light, move it closer to the window, but not into the airflow from the heating. |
| Soil / container | Airy, coarse orchid bark with unobstructed drainage holes. |

### Watering frequency by season
*The number of days is a typical guide to the interval between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 7–10 days, check the bark and inner roots every 4–5 days |
| Summer (June–August) | 5–8 days, check every 3–4 days in hot weather |
| Autumn (September–November) | 7–12 days, check every 5–6 days |
| Winter (December–February) | 10–18 days, check every 6–8 days, water only if the bark has dried |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | Look at the bark and the roots inside the pot every 5–7 days. Water when the bark is almost dry and the roots in the pot are mostly silvery. A moist centre is a reason to wait. |
| Method | Take out the inner pot. Run water through the bark over the sink, or soak the pot to 1/2–2/3 of its height for 5–8 minutes. Do not wet the leaf axils or the crown. |
| Amount / water | For a ~12 cm pot, running water through usually takes 150–250 ml. For a soak, the water level matters more than the volume. Water at 22–25 °C, soft/settled or rainwater. |
| After watering | Let the water drain for 15–20 minutes and empty the cachepot. If the crown gets wet by accident, blot it with a tissue. Do not soak the aerial roots on purpose. |

### Check after care
Check the roots through the pot, the firmness of the leaves and the appearance of new growth.

Next planned check according to the previous calendar: 30.11.2026. Water only according to the plant's condition.$md$),
('f9e1b860-1f50-5290-a969-369a8d7f50ed', 'DE', 'Schmetterlingsorchidee (umgetopft)', $md$**Bestimmung:** Phalaenopsis-Hybride. Gruppe bestimmt, Sorte unbekannt · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Eine tropische epiphytische Orchidee. Die Wurzeln atmen in grober Rinde, nicht in gewöhnlicher Erde. Im transparenten Topf sagt der Zustand der Wurzeln mehr aus als eine trockene Oberfläche.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Wohnzimmer, Fensterbank rechts. Berührung mit dem kalten Glas und den direkten heißen Luftstrom vom Heizkörper vermeiden. |
| Beobachtungen | Eine früher umgetopfte Orchidee, die sich erholt, ohne sichere Anzeichen, dass sie dringend erneut umgetopft werden muss. Der bisherige Verlauf ist in der Inspektion nur kurz beschrieben. |
| Erde und Drainage | Rinde und Wurzeln prüfen. Drainage: Innentopf vorhanden. |
| Bewertung / Risiken | Die archivierte Fotoserie gibt keinen Grund zur Annahme, dass die Wurzeln krank sind. Der Zustand nach dem früheren Umtopfen muss mit neuen Fotos bestätigt werden. |

### Bereits erledigt
Stabile Bedingungen beibehalten, ohne Notwendigkeit keine weiteren Eingriffe an den Wurzeln.

### Empfohlene Verbesserungen
Die Rinde nicht erneut wechseln, solange sie keine Zerfallsanzeichen zeigt. Bei der nächsten Inspektion Topfwände, Wurzeln und Vegetationspunkt prüfen. Keine Wasseransammlung im Übertopf zulassen.

**Umtopfen:** Derzeit nicht planen

### Pflege-Updates
- 17.11.2026: letzte tatsächliche Wassergabe laut Blatt der Fotonotizen.
- 01.12.2026: Feuchtekontrolle — das Substrat war noch feucht, das Gießen wurde ausgelassen. Erneute Kontrolle in einigen Tagen statt nach festem Plan: nächste Kontrolle 05.12.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Im Sommer 20–27 °C, im Winter 18–23 °C, ohne kaltes Glas und Zugluft. |
| Luftfeuchtigkeit | 45–65%. Bei höherer Luftfeuchtigkeit ist Luftzirkulation besonders wichtig. |
| Licht | Helles, diffuses Licht. Bei schwachem Winterlicht näher ans Fenster, aber nicht in den Luftstrom der Heizung. |
| Erde / Gefäß | Luftige, grobe Orchideenrinde mit freien Abzugslöchern. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert für den Abstand zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Plan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 7–10 Tage, Rinde und innere Wurzeln alle 4–5 Tage prüfen |
| Sommer (Juni–August) | 5–8 Tage, bei Hitze alle 3–4 Tage prüfen |
| Herbst (September–November) | 7–12 Tage, alle 5–6 Tage prüfen |
| Winter (Dezember–Februar) | 10–18 Tage, alle 6–8 Tage prüfen, nur gießen, wenn die Rinde abgetrocknet ist |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Alle 5–7 Tage Rinde und Wurzeln im Topf ansehen. Gießen, wenn die Rinde fast trocken ist und die Wurzeln im Topf überwiegend silbrig sind. Eine feuchte Mitte ist ein Grund zu warten. |
| Methode | Den Innentopf herausnehmen. Über dem Spülbecken Wasser durch die Rinde laufen lassen oder den Topf 5–8 Minuten lang bis zu 1/2–2/3 seiner Höhe ins Tauchbad stellen. Blattachseln und Vegetationspunkt nicht benetzen. |
| Menge / Wasser | Für einen Topf von ~12 cm braucht man beim Durchgießen meist 150–250 ml. Beim Tauchbad zählt der Wasserstand mehr als die Menge. Wasser 22–25 °C, weich/abgestanden oder Regenwasser. |
| Nach dem Gießen | Das Wasser 15–20 Minuten ablaufen lassen und den Übertopf leeren. Ist der Vegetationspunkt versehentlich nass geworden, mit einem Tuch abtupfen. Luftwurzeln nicht absichtlich einweichen. |

### Kontrolle nach der Pflege
Wurzeln durch den Topf, Festigkeit der Blätter und neuen Austrieb kontrollieren.

Nächste geplante Kontrolle laut bisherigem Kalender: 30.11.2026. Gießen nur nach Zustand.$md$),
('f9e1b860-1f50-5290-a969-369a8d7f50ed', 'RU', 'Орхидея фаленопсис (пересаженная)', $md$**Идентификация:** Гибрид Phalaenopsis. Группа определена, сорт неизвестен · **Осмотр:** 22.11.2026

### Что это за растение
Тропическая эпифитная орхидея. Корни дышат в крупной коре, а не в обычной земле. Состояние корней в прозрачном горшке информативнее сухой поверхности.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Зал, подоконник справа. Избегать касания холодного стекла и прямого горячего потока от радиатора. |
| Наблюдения | Ранее пересаженная и восстанавливающаяся орхидея, без уверенных признаков срочной необходимости новой пересадки. История состояния в осмотре описана кратко. |
| Грунт и дренаж | Проверить кору и корни. Дренаж: есть внутренний горшок. |
| Оценка / риски | По архивной серии нет оснований утверждать, что корни больны. Состояние после прежней пересадки требуется подтверждать свежими снимками. |

### Что уже сделано
Сохранить стабильные условия, новые манипуляции с корнями без необходимости не проводить.

### Что рекомендуется улучшить
Не менять кору повторно без признаков её распада. При следующем осмотре проверить стенки горшка, корни и точку роста. Исключить накопление воды в кашпо.

**Пересадка:** Не планировать сейчас

### Обновления ухода
- 17.11.2026: последний фактический полив по листу «Фото и наблюдения».
- 01.12.2026: контроль влажности — субстрат ещё влажный, полив пропущен. Повторная проверка через несколько дней, не по фиксированному графику: перепроверить 05.12.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Летом 20–27 °C, зимой 18–23 °C, без холодного стекла и сквозняка. |
| Влажность воздуха | 45–65%. При более высокой влажности особенно важна циркуляция воздуха. |
| Освещение | Яркий рассеянный свет. При слабом зимнем освещении ближе к окну, но не к отопительному потоку. |
| Грунт / ёмкость | Воздушная крупная кора для орхидей, свободные отверстия для стока. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 7–10 дней, проверять кору и внутренние корни каждые 4–5 дней |
| Лето (июнь–август) | 5–8 дней, проверять каждые 3–4 дня в жару |
| Осень (сентябрь–ноябрь) | 7–12 дней, проверять каждые 5–6 дней |
| Зима (декабрь–февраль) | 10–18 дней, проверять каждые 6–8 дней, только если кора подсохла |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Каждые 5–7 дней смотреть кору и корни внутри. Поливать, когда кора почти сухая, корни в горшке в основном серебристые. Влажный центр — повод подождать. |
| Способ | Достать внутренний горшок. Пролить сквозь кору над раковиной либо погрузить горшок на 1/2–2/3 высоты на 5–8 минут. Не мочить пазухи листьев и точку роста. |
| Количество / вода | Для горшка ~12 см обычно уйдёт 150–250 мл при проливе. Для погружения важнее уровень воды, а не объём. Вода 22–25 °C, мягкая/отстоянная или дождевая. |
| После полива | Дать воде стечь 15–20 минут, вылить воду из кашпо. Если точка роста случайно намокла — промокнуть салфеткой. Воздушные корни не замачивать специально. |

### Контроль после ухода
Проверять корни сквозь горшок, плотность листьев и появление нового роста.

Ближайшая плановая проверка по прежнему календарю: 30.11.2026. Полив только по состоянию.$md$),
('e4573086-0487-54b6-87bd-4e255e5cbd0e', 'EN', 'Fragrant dracaena', $md$**Identification:** Species identification presumably correct · **Inspection:** 22.11.2026

### What this plant is
A tropical evergreen foliage plant with a rosette of strap-shaped leaves. Sensitive to prolonged waterlogging and to salts in the water.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Bright indirect light. Do not move it to the middle of the room just to keep it away from the glass if there is no cold draught. |
| Observations | The leaves are green with a few problem patches, and the soil looks compacted. It stands in the kitchen on the large table next to the balcony door. |
| Soil and drainage | Compacted greyish soil. Drainage: needs checking. |
| Assessment / risks | The compacted substrate makes it harder to judge the moisture. The main risk is overwatering the bottom layer or chilling the roots while the room is aired. |

### Already done
The position by the window has been agreed. During the morning airing, move it out of the cold airflow, then put it back.

### Recommended improvements
Before the next watering, make sure the pot has drainage holes. If possible, check the bottom third of the root ball. In winter, keep it on the bright side of the table and move it away when the balcony door is open.

**Repotting:** In spring, depending on condition

### Care updates
- 23.11.2026: watered as recommended, volume not reported. Soil at the 22.11.2026 inspection: compacted greyish soil. Moisture after watering was not measured, check on 30.11.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | Preferably 18–26 °C. In winter, try to keep it at ≥18 °C. |
| Air humidity | Guide value 45–65%. Leaf tips can dry out in very dry air. |
| Light | Bright indirect light. Short winter sun is acceptable as long as the plant does not overheat. |
| Soil / container | Loose all-purpose substrate with perlite/bark. Drainage holes are mandatory. |

### Watering frequency by season
*The number of days is a typical guide to the interval between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 10–14 days, check every 5–6 days |
| Summer (June–August) | 7–12 days, check every 4–5 days |
| Autumn (September–November) | 10–18 days, check every 5–7 days |
| Winter (December–February) | 14–25 days, check every 7–8 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | Check every 4–5 days: the top 3–5 cm should be dry and there should be no wetness at the bottom. A dense dry crust on its own is not an indicator. |
| Method | First check the pot's drainage holes. If there is drainage, pour slowly in a circle in 2–3 portions, not right at the trunk. If the drainage is unknown, do not water heavily until it has been checked. |
| Amount / water | For the medium pot in the photo, start with 150–250 ml and, if needed, increase to ~250–400 ml until the first drops reach the saucer. Water at 20–24 °C, settled. |
| After watering | After 10–20 minutes, pour off all the water. Do not mist the centre of the rosette. If cold air comes from the door, postpone watering until the root ball has warmed up. |

### Check after care
The state of the young leaves, drying leaf tips and the moisture deep in the pot.

Next planned check according to the previous calendar: 30.11.2026. Water only according to the plant's condition.$md$),
('e4573086-0487-54b6-87bd-4e255e5cbd0e', 'DE', 'Duftender Drachenbaum', $md$**Bestimmung:** Artbestimmung vermutlich richtig · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Eine tropische immergrüne Blattschmuckpflanze mit einer Rosette riemenförmiger Blätter. Empfindlich gegenüber anhaltender Staunässe und Salzen im Wasser.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Helles, diffuses Licht. Nicht nur wegen des Abstands zum Glas in die Raummitte stellen, wenn keine kalte Zugluft herrscht. |
| Beobachtungen | Die Blätter sind grün mit einzelnen Problemstellen, die Erde wirkt verdichtet. Steht in der Küche auf dem großen Tisch neben der Balkontür. |
| Erde und Drainage | Verdichtete gräuliche Erde. Drainage: muss geprüft werden. |
| Bewertung / Risiken | Das verdichtete Substrat erschwert die Beurteilung der Feuchte. Hauptrisiko ist, die untere Schicht zu vernässen oder die Wurzeln beim Lüften auszukühlen. |

### Bereits erledigt
Der Platz am Fenster ist abgestimmt. Während des morgendlichen Lüftens aus dem kalten Luftstrom nehmen, danach zurückstellen.

### Empfohlene Verbesserungen
Vor der nächsten Wassergabe sicherstellen, dass Abzugslöcher vorhanden sind. Wenn möglich, das untere Drittel des Wurzelballens prüfen. Im Winter auf der hellen Seite des Tisches halten und bei offener Balkontür wegstellen.

**Umtopfen:** Im Frühjahr je nach Zustand

### Pflege-Updates
- 23.11.2026: nach Empfehlung gegossen, Menge nicht mitgeteilt. Erde bei der Inspektion am 22.11.2026: verdichtete gräuliche Erde. Die Feuchte nach dem Gießen wurde nicht gemessen, Kontrolle am 30.11.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Vorzugsweise 18–26 °C. Im Winter möglichst ≥18 °C halten. |
| Luftfeuchtigkeit | Richtwert 45–65%. In sehr trockener Luft können die Blattspitzen eintrocknen. |
| Licht | Hell und diffus. Kurze Wintersonne ist zulässig, solange die Pflanze nicht überhitzt. |
| Erde / Gefäß | Lockeres Universalsubstrat mit Perlite/Rinde. Abzugslöcher sind Pflicht. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert für den Abstand zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Plan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 10–14 Tage, alle 5–6 Tage prüfen |
| Sommer (Juni–August) | 7–12 Tage, alle 4–5 Tage prüfen |
| Herbst (September–November) | 10–18 Tage, alle 5–7 Tage prüfen |
| Winter (Dezember–Februar) | 14–25 Tage, alle 7–8 Tage prüfen |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Alle 4–5 Tage prüfen: oben 3–5 cm trocken und unten keine Nässe. Eine feste trockene Kruste allein ist kein Anzeichen. |
| Methode | Zuerst die Abzugslöcher des Topfes prüfen. Mit Drainage langsam im Kreis in 2–3 Portionen gießen, nicht direkt am Stamm. Ist die Drainage unbekannt, vor der Prüfung nicht reichlich durchgießen. |
| Menge / Wasser | Für den mittelgroßen Topf auf dem Foto mit 150–250 ml beginnen und bei Bedarf auf ~250–400 ml steigern, bis die ersten Tropfen in den Untersetzer laufen. Wasser 20–24 °C, abgestanden. |
| Nach dem Gießen | Nach 10–20 Minuten das gesamte Wasser abgießen. Das Herz der Rosette nicht besprühen. Kommt Kälte von der Tür, das Gießen aufschieben, bis der Wurzelballen durchgewärmt ist. |

### Kontrolle nach der Pflege
Zustand der jungen Blätter, eintrocknende Blattspitzen, Feuchte tief im Topf.

Nächste geplante Kontrolle laut bisherigem Kalender: 30.11.2026. Gießen nur nach Zustand.$md$),
('e4573086-0487-54b6-87bd-4e255e5cbd0e', 'RU', 'Драцена душистая', $md$**Идентификация:** Предположительно верное видовое определение · **Осмотр:** 22.11.2026

### Что это за растение
Тропическое вечнозелёное декоративно-лиственное растение с розеткой ремневидных листьев. Чувствительно к длительному переувлажнению и солям в воде.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Яркий рассеянный свет. Не переставлять в середину комнаты только ради удаления от стекла, если нет холодного сквозняка. |
| Наблюдения | Листья зелёные с отдельными проблемными участками, грунт выглядит слежавшимся. Стоит в кухне на большом столе рядом с балконной дверью. |
| Грунт и дренаж | Слежавшийся сероватый грунт. Дренаж: нужна проверка. |
| Оценка / риски | Слежавшийся субстрат ухудшает оценку влажности. Основной риск — переувлажнить нижний слой или охладить корни при проветривании. |

### Что уже сделано
Положение у окна согласовано. На время утреннего проветривания убирать из холодного потока, затем возвращать.

### Что рекомендуется улучшить
До следующего полива убедиться в наличии отверстий. По возможности проверить нижнюю треть кома. Зимой держать у светлой стороны стола и убирать при открытой балконной двери.

**Пересадка:** По состоянию весной

### Обновления ухода
- 23.11.2026: полито по рекомендациям, объём не сообщён. Состояние грунта на осмотре 22.11: слежавшийся сероватый грунт. Влажность после полива не измерялась, контроль 30.11.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Предпочтительно 18–26 °C. Зимой стараться держать ≥18 °C. |
| Влажность воздуха | Ориентир 45–65%. Кончики могут подсыхать в очень сухом воздухе. |
| Освещение | Яркий рассеянный. Короткое зимнее солнце допустимо без перегрева. |
| Грунт / ёмкость | Универсальный рыхлый субстрат с перлитом/корой. Дренажные отверстия обязательны. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 10–14 дней, проверять раз в 5–6 дней |
| Лето (июнь–август) | 7–12 дней, проверять раз в 4–5 дней |
| Осень (сентябрь–ноябрь) | 10–18 дней, проверять раз в 5–7 дней |
| Зима (декабрь–февраль) | 14–25 дней, проверять раз в 7–8 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Проверять раз в 4–5 дней: сухие 3–5 см сверху и отсутствие сырости внизу. Плотная сухая корочка сама по себе не показатель. |
| Способ | Вначале проверить отверстия горшка. При наличии дренажа лить по кругу медленно в 2–3 приёма, не у самого ствола. При неизвестном дренаже до проверки не проливать обильно. |
| Количество / вода | Для среднего горшка на фото начать со 150–250 мл, при необходимости довести до ~250–400 мл до первых капель в поддон. Вода 20–24 °C, отстоянная. |
| После полива | Через 10–20 минут слить всю воду. Не опрыскивать сердцевину. При холоде от двери полив отложить до прогрева кома. |

### Контроль после ухода
Состояние молодых листьев, подсыхание кончиков, влажность в глубине горшка.

Ближайшая плановая проверка по прежнему календарю: 30.11.2026. Полив только по состоянию.$md$),
('12f17b4c-7da6-5fea-a2f7-e150907bef66', 'EN', 'Kumquat', $md$**Identification:** Known to be a kumquat, exact species/cultivar not determined (Citrus japonica, kumquat group) · **Inspection:** 22.11.2026

### What this plant is
An evergreen fruiting citrus tree. In winter it needs especially good light and more moderate evaporation: in a warm, dark overwintering spot it often curls and drops its leaves.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | In winter it needs the maximum available light, without a cold draught from an open door. |
| Observations | After it was brought in from outdoors in autumn, the leaves began to curl. The soil is dense, almost rock-hard on top, and used to stay wet for a long time. |
| Soil and drainage | Dry to 6–7 cm, deeper unknown. Drainage: pot with a saucer. |
| Assessment / risks | Leaf curl after the move indoors and the very dense soil point to stress from the growing conditions. The cause cannot be reduced to a lack of water alone. |

### Already done
A thin surface layer with a greenish film was removed, and the soil was carefully loosened to a depth of about 1 cm. The pot was moved to the small table closer to the window.

### Recommended improvements
First priority: measure the moisture at the bottom of the pot or the weight of the pot. Do not pour water onto the dry crust. Give it the brightest possible spot, and in spring repot it into an airy citrus mix.

**Repotting:** March–April 2027

### Care updates
- 23.11.2026: watered as recommended, volume not reported. Soil at the 22.11.2026 inspection: dry to 6–7 cm, deeper unknown. Next check 28.11.2026. After this watering the leaves looked significantly better.
- 01.12.2026: watered again, the leaves had noticeably improved after the previous watering. Volume not reported. Check the moisture inside the dense root ball on 03.12.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 18–27 °C in summer. A cool, bright overwintering at about 8–15 °C is better. In a warm overwintering spot, the brightest possible light is needed. |
| Air humidity | About 45–65%. Avoid the dry heat from the radiator. |
| Light | As much sun as is available in winter. In the warm season, accustom it to direct sun gradually. |
| Soil / container | Citrus substrate with perlite/pumice, slightly acidic and free-draining. |

### Watering frequency by season
*The number of days is a typical guide to the interval between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 5–10 days, check twice a week |
| Summer (June–August) | 3–7 days in hot weather, check every day or two |
| Autumn (September–November) | 7–14 days, check every 3–5 days |
| Winter (December–February) | 10–21 days in cool conditions, check every 4–6 days. A warm overwintering may require more frequent watering |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | Check after 3–5 days, but water only when the bottom part of the compacted root ball is not wet. A dry top 6–7 cm does NOT prove that the bottom is dry. |
| Method | If the drainage is clear and the depth has really dried out, water slowly with lukewarm water around the outer edge, in portions of ~100 ml with pauses. Do not pour onto the trunk. Check whether the water soaks in. |
| Amount / water | Guide for the current pot: start with 200–300 ml and, if needed, increase to ~400–600 ml until a little water drains out. Water at 20–24 °C, preferably soft. |
| After watering | After 15–20 minutes, empty the saucer. If the water runs straight down the pot wall and the middle stays dry, do not water again right away: plan for a loose citrus soil. |

### Check after care
Check the bottom part of the root ball, not just the dry crust. In spring, replace the soil with a loose citrus mix with mineral grit.

Next planned check according to the previous calendar: 28.11.2026. Water only according to the plant's condition.$md$),
('12f17b4c-7da6-5fea-a2f7-e150907bef66', 'DE', 'Kumquat', $md$**Bestimmung:** Als Kumquat bekannt, genaue Art/Sorte nicht bestimmt (Citrus japonica, Kumquat-Gruppe) · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Ein immergrüner fruchttragender Zitrusbaum. Im Winter braucht er besonders gutes Licht und eine gemäßigtere Verdunstung: Bei warmer, dunkler Überwinterung rollt er oft die Blätter ein und wirft sie ab.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Im Winter maximal verfügbares Licht, ohne kalte Zugluft von der offenen Tür. |
| Beobachtungen | Nachdem er im Herbst von draußen hereingeholt wurde, begannen sich die Blätter einzurollen. Die Erde ist dicht, oben fast steinhart, und blieb früher lange nass. |
| Erde und Drainage | Trocken bis 6–7 cm, tiefer unbekannt. Drainage: Topf mit Untersetzer. |
| Bewertung / Risiken | Eingerollte Blätter nach dem Hereinholen und die sehr dichte Erde deuten auf Stress durch die Bedingungen hin. Die Ursache lässt sich nicht allein auf Wassermangel zurückführen. |

### Bereits erledigt
Eine dünne Oberflächenschicht mit grünlichem Belag wurde entfernt, die Erde vorsichtig etwa 1 cm tief gelockert. Der Topf wurde auf den kleinen Tisch näher ans Fenster gestellt.

### Empfohlene Verbesserungen
Erste Priorität: die Feuchte am Topfboden bzw. das Topfgewicht messen. Nicht auf die trockene Kruste gießen. Den hellsten möglichen Platz geben und im Frühjahr in eine luftdurchlässige Zitruserde umtopfen.

**Umtopfen:** März–April 2027

### Pflege-Updates
- 23.11.2026: nach Empfehlung gegossen, Menge nicht mitgeteilt. Erde bei der Inspektion am 22.11.2026: trocken bis 6–7 cm, tiefer unbekannt. Nächste Kontrolle 28.11.2026. Danach sahen die Blätter deutlich besser aus.
- 01.12.2026: erneut gegossen, nach der vorigen Wassergabe hatten sich die Blätter merklich verbessert. Menge nicht mitgeteilt. Feuchte im Inneren des dichten Wurzelballens am 03.12.2026 prüfen.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Im Sommer 18–27 °C. Besser ist eine kühle, helle Überwinterung bei etwa 8–15 °C. Bei warmer Überwinterung ist möglichst helles Licht nötig. |
| Luftfeuchtigkeit | Etwa 45–65%. Trockene Heizungswärme vermeiden. |
| Licht | Im Winter so viel Sonne wie möglich. In der warmen Jahreszeit schrittweise an direkte Sonne gewöhnen. |
| Erde / Gefäß | Zitrussubstrat mit Perlite/Bims, leicht sauer und gut durchlässig. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert für den Abstand zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Plan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 5–10 Tage, 2-mal pro Woche prüfen |
| Sommer (Juni–August) | 3–7 Tage bei Hitze, alle ein bis zwei Tage prüfen |
| Herbst (September–November) | 7–14 Tage, alle 3–5 Tage prüfen |
| Winter (Dezember–Februar) | 10–21 Tage bei Kühle, alle 4–6 Tage prüfen. Eine warme Überwinterung kann häufigeres Gießen erfordern |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Nach 3–5 Tagen prüfen, aber nur gießen, wenn der untere Teil des verdichteten Wurzelballens nicht nass ist. Trockene obere 6–7 cm beweisen NICHT, dass es am Boden trocken ist. |
| Methode | Ist die Drainage frei und die Tiefe wirklich abgetrocknet, langsam mit lauwarmem Wasser am äußeren Rand in Portionen von ~100 ml mit Pausen gießen. Nicht auf den Stamm gießen. Prüfen, ob das Wasser einzieht. |
| Menge / Wasser | Richtwert für den jetzigen Topf: mit 200–300 ml beginnen und bei Bedarf auf ~400–600 ml steigern, bis etwas Wasser abläuft. Wasser 20–24 °C, am besten weich. |
| Nach dem Gießen | Nach 15–20 Minuten den Untersetzer leeren. Läuft das Wasser an der Topfwand vorbei und bleibt die Mitte trocken, nicht gleich nochmals gießen: lockere Zitruserde einplanen. |

### Kontrolle nach der Pflege
Den unteren Teil des Wurzelballens prüfen, nicht nur die trockene Kruste. Im Frühjahr die Erde durch eine lockere Zitrusmischung mit mineralischem Zuschlag ersetzen.

Nächste geplante Kontrolle laut bisherigem Kalender: 28.11.2026. Gießen nur nach Zustand.$md$),
('12f17b4c-7da6-5fea-a2f7-e150907bef66', 'RU', 'Кумкват', $md$**Идентификация:** Кумкват известен, точный вид/сорт не установлен (Citrus japonica, группа кумкватов) · **Осмотр:** 22.11.2026

### Что это за растение
Вечнозелёное плодовое цитрусовое дерево. Зимой нуждается в особенно хорошем освещении и более умеренном испарении: при тёплой тёмной зимовке часто скручивает и сбрасывает листья.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Зимой нужно максимальное доступное освещение, без холодного сквозняка от открытой двери. |
| Наблюдения | После переноса с улицы осенью листья начали скручиваться. Почва плотная, почти каменная сверху, раньше долго оставалась мокрой. |
| Грунт и дренаж | Сухо до 6–7 см, глубже неизвестно. Дренаж: горшок с поддоном. |
| Оценка / риски | Скручивание листвы после переноса внутрь и очень плотный грунт указывают на стресс условий. Причину нельзя свести только к нехватке воды. |

### Что уже сделано
Снят тонкий поверхностный слой с зеленоватым налётом, почва осторожно разрыхлена примерно на 1 см. Горшок перенесён на малый стол ближе к окну.

### Что рекомендуется улучшить
Первый приоритет — измерить влажность у дна/вес горшка. Не лить по сухой корке. Дать максимально светлое место, весной пересадить в воздухопроницаемую цитрусовую смесь.

**Пересадка:** Март–апрель 2027

### Обновления ухода
- 23.11.2026: полито по рекомендациям, объём не сообщён. Состояние грунта на осмотре 22.11: сухо до 6–7 см, глубже неизвестно. Следующая проверка 28.11.2026. После этого полива листья стали выглядеть значительно лучше.
- 01.12.2026: повторный полив, после предыдущего листья заметно улучшились. Объём не сообщён. Проверить влажность внутри плотного кома 03.12.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Летом 18–27 °C, лучше прохладная светлая зимовка около 8–15 °C. При тёплой зимовке нужен максимально яркий свет. |
| Влажность воздуха | Около 45–65%, избегать сухого жара батареи. |
| Освещение | Максимум доступного солнца зимой. В тёплый сезон приучать к прямому солнцу постепенно. |
| Грунт / ёмкость | Субстрат для цитрусов с перлитом/пемзой, слабокислый, с хорошим стоком. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 5–10 дней, проверять 2 раза в неделю |
| Лето (июнь–август) | 3–7 дней в жару, проверять через день-два |
| Осень (сентябрь–ноябрь) | 7–14 дней, проверять каждые 3–5 дней |
| Зима (декабрь–февраль) | 10–21 день в прохладе, проверять каждые 4–6 дней. Тёплая зимовка может потребовать чаще |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Проверять через 3–5 дней, но поливать лишь когда нижняя часть слежавшегося кома не мокрая. Сухость верхних 6–7 см НЕ доказывает сухость у дна. |
| Способ | Если дренаж свободен и глубина действительно просохла, пролить тёплой водой по внешнему кругу медленно, порциями ~100 мл с паузами. Не лить на ствол. Проверить, впитывается ли вода. |
| Количество / вода | Ориентир для текущего горшка: начать с 200–300 мл и при необходимости довести до ~400–600 мл, пока не появится немного стока. Вода 20–24 °C, лучше мягкая. |
| После полива | Через 15–20 минут осушить поддон. Если вода пролетает по стенке, а середина остаётся сухой, не повторять полив подряд: планировать рыхлый цитрусовый грунт. |

### Контроль после ухода
Проверять нижнюю часть кома, а не только сухую корку. Весной заменить грунт на рыхлую смесь для цитрусов с минеральным разрыхлителем.

Ближайшая плановая проверка по прежнему календарю: 28.11.2026. Полив только по состоянию.$md$),
('44b51388-e1c3-5559-899d-01e86d9a6fe5', 'EN', 'Monstera (Swiss cheese plant)', $md$**Identification:** High confidence, based on the characteristic split leaves · **Inspection:** 22.11.2026

### What this plant is
A tropical climber with aerial roots. The large split leaves develop when the plant has enough light, nutrients and a healthy root system.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | A bright spot without cold draughts and without hot air from the radiator. |
| Observations | A history of severe overwatering and loss of large leaves. After repotting in summer it produced new small leaves. In autumn, yellowing and brown edges appeared again. |
| Soil and drainage | Still slightly moist below the surface. Drainage: inner pot with drainage. |
| Assessment / risks | Renewed yellowing after earlier overwatering and with moist deeper layers is a reason to suspect root problems or poor light, but it is not a diagnosis of rot. |

### Already done
A little of the old surface layer was removed. The photos show no obvious soft rot on the roots or stems. Do not cut off the dry-looking tip of an aerial root if the rest of it is firm. Moved to the small table by the window.

### Recommended improvements
Do not water while the soil is still slightly moist. Do not cut off firm aerial roots. Watch how the yellowing develops. If the leaf bases turn soft or there is a smell, check the roots outside the schedule.

**Repotting:** Not urgent

### Care updates
- 01.12.2026: watered, volume not given. Condition at watering not specified. Next check 05.12.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 19–28 °C in summer, ideally 18–23 °C in winter. Do not allow prolonged periods below 16 °C. |
| Air humidity | 45–70%. Avoid dampness in still, cold air. |
| Light | Plenty of indirect light. Low winter light often produces smaller leaves. |
| Soil / container | Coarse mix: potting soil + bark + perlite/pumice, with drainage. |

### Watering frequency by season
*The number of days is a typical guide to the interval between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 7–12 days, check twice a week |
| Summer (June–August) | 5–10 days, check every 3–4 days |
| Autumn (September–November) | 10–17 days, check every 5–6 days |
| Winter (December–February) | 14–24 days, check every 6–8 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | Check the top third of the root ball every 4–6 days. Given the moisture below the surface found on 22.11.2026, postpone watering. |
| Method | Take the inner pot out of the cachepot. If the top third has dried well and the bottom is not waterlogged, pour around the edge in 2–3 portions until a little water drains out. |
| Amount / water | Large inner pot: start with 300–450 ml. The total guide is ~400–700 ml, but stop according to the actual drainage and moisture. Water at 20–24 °C. |
| After watering | Let it drain completely for 15–20 minutes and do not put it back in the cachepot with water in it. Do not water again because of yellowing leaves without checking the roots. |

### Check after care
New leaves, yellowing of the old ones, soft stems, the smell of the substrate and the drying of the top third of the root ball.

Next planned check according to the previous calendar: 28.11.2026. Water only according to the plant's condition.$md$),
('44b51388-e1c3-5559-899d-01e86d9a6fe5', 'DE', 'Köstliches Fensterblatt', $md$**Bestimmung:** Hohe Sicherheit anhand der typischen geschlitzten Blätter · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Eine tropische Kletterpflanze mit Luftwurzeln. Die großen geschlitzten Blätter entwickeln sich bei ausreichend Licht, Nährstoffen und einem gesunden Wurzelsystem.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Heller Platz ohne kalte Zugluft und ohne heiße Heizungsluft. |
| Beobachtungen | Vorgeschichte mit starker Überwässerung und Verlust großer Blätter. Nach dem Umtopfen im Sommer kamen neue kleine Blätter. Im Herbst traten erneut Vergilbungen und braune Ränder auf. |
| Erde und Drainage | Unter der Oberfläche noch leicht feucht. Drainage: Innentopf mit Drainage. |
| Bewertung / Risiken | Erneutes Vergilben nach früherer Überwässerung und bei feuchter Tiefe ist ein Grund, Wurzelprobleme oder zu wenig Licht zu vermuten, aber keine Fäulnisdiagnose. |

### Bereits erledigt
Etwas alte Oberflächenschicht wurde entfernt. Wurzeln und Stängel zeigen auf den Fotos keine deutliche Weichfäule. Eine äußerlich trockene Luftwurzelspitze nicht abschneiden, wenn der Rest fest ist. Auf den kleinen Tisch ans Fenster gestellt.

### Empfohlene Verbesserungen
Solange die Erde leicht feucht ist, nicht gießen. Feste Luftwurzeln nicht abschneiden. Den Verlauf der Vergilbung beobachten. Bei weichen Blattansätzen oder Geruch die Wurzeln außerhalb des Plans prüfen.

**Umtopfen:** Nicht dringend

### Pflege-Updates
- 01.12.2026: gegossen, Wassermenge nicht angegeben. Zustand beim Gießen nicht näher beschrieben. Nächste Kontrolle 05.12.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Im Sommer 19–28 °C, im Winter möglichst 18–23 °C. Nicht längere Zeit unter 16 °C. |
| Luftfeuchtigkeit | 45–70%. Feuchte in stehender kalter Luft vermeiden. |
| Licht | Viel diffuses Licht. Schwaches Winterlicht führt oft zu kleineren Blättern. |
| Erde / Gefäß | Grobe Mischung: Erde + Rinde + Perlite/Bims, mit Drainage. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert für den Abstand zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Plan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 7–12 Tage, 2-mal pro Woche prüfen |
| Sommer (Juni–August) | 5–10 Tage, alle 3–4 Tage prüfen |
| Herbst (September–November) | 10–17 Tage, alle 5–6 Tage prüfen |
| Winter (Dezember–Februar) | 14–24 Tage, alle 6–8 Tage prüfen |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Alle 4–6 Tage das obere Drittel des Wurzelballens prüfen. Wegen der am 22.11.2026 festgestellten Feuchte unter der Oberfläche das Gießen aufschieben. |
| Methode | Den Innentopf aus dem Übertopf nehmen. Ist das obere Drittel gut abgetrocknet und der untere Teil nicht vernässt, rundherum in 2–3 Portionen gießen, bis etwas Wasser abläuft. |
| Menge / Wasser | Großer Innentopf: mit 300–450 ml beginnen. Richtwert insgesamt ~400–700 ml, aber nach tatsächlichem Ablauf und Feuchte aufhören. Wasser 20–24 °C. |
| Nach dem Gießen | 15–20 Minuten vollständig abtropfen lassen und nicht mit Wasser im Übertopf zurückstellen. Nicht wegen vergilbender Blätter erneut gießen, ohne die Wurzeln zu prüfen. |

### Kontrolle nach der Pflege
Neue Blätter, Vergilbung der alten, Weichheit der Stängel, Geruch des Substrats, Abtrocknen des oberen Drittels des Wurzelballens.

Nächste geplante Kontrolle laut bisherigem Kalender: 28.11.2026. Gießen nur nach Zustand.$md$),
('44b51388-e1c3-5559-899d-01e86d9a6fe5', 'RU', 'Монстера', $md$**Идентификация:** По характерным прорезным листьям — высокая уверенность · **Осмотр:** 22.11.2026

### Что это за растение
Тропическая лиана с воздушными корнями. Крупные разрезные листья развиваются при достаточном свете, питании и здоровой корневой системе.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Светлое место без холодных сквозняков и без горячего радиаторного воздуха. |
| Наблюдения | История сильного перелива и потери крупных листьев. После пересадки летом были новые маленькие листья. Осенью вновь появились желтизна и коричневые края. |
| Грунт и дренаж | Ниже поверхности ещё влажновато. Дренаж: внутренний горшок с дренажом. |
| Оценка / риски | Повторное пожелтение на фоне прежнего перелива и влажной глубины — повод подозревать проблемы корней или слабую освещённость, но не диагноз гнили. |

### Что уже сделано
Снят немного старый поверхностный слой. Корни и стебли без явной мягкой гнили на снимках. Внешне сухой кончик воздушного корня не обрезать, если остальная часть плотная. Перенесена к окну на малый стол.

### Что рекомендуется улучшить
Пока грунт влажноват, не поливать. Не срезать плотные воздушные корни. Наблюдать за динамикой желтизны. При мягких основаниях или запахе проверить корни вне графика.

**Пересадка:** Нет срочной

### Обновления ухода
- 01.12.2026: полито, объём воды не указан. Состояние при поливе не уточнено. Следующая проверка 05.12.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Летом 19–28 °C, зимой желательно 18–23 °C. Не допускать длительно <16 °C. |
| Влажность воздуха | 45–70%, избегать сырости в неподвижном холодном воздухе. |
| Освещение | Много рассеянного света. Низкий зимний свет часто даёт более мелкие листья. |
| Грунт / ёмкость | Крупнофракционная смесь: грунт + кора + перлит/пемза, дренаж. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 7–12 дней, проверять 2 раза в неделю |
| Лето (июнь–август) | 5–10 дней, проверять каждые 3–4 дня |
| Осень (сентябрь–ноябрь) | 10–17 дней, проверять каждые 5–6 дней |
| Зима (декабрь–февраль) | 14–24 дня, проверять каждые 6–8 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Раз в 4–6 дней проверять верхнюю треть корневого кома. При влажности ниже поверхности, выявленной 22.11, полив отложить. |
| Способ | Вынуть внутренний горшок из кашпо. Если верхняя треть хорошо подсохла и низ не заболочен, лить по окружности в 2–3 приёма, до небольшого стока. |
| Количество / вода | Большой внутренний горшок: начать с 300–450 мл. Суммарно ориентир ~400–700 мл, но остановиться по реальному стоку и влажности. Вода 20–24 °C. |
| После полива | Дать полностью стечь 15–20 минут, не возвращать в кашпо с водой. Не поливать повторно из-за желтеющих листьев без проверки корней. |

### Контроль после ухода
Новые листья, желтизна старых, мягкость стеблей, запах субстрата, просыхание верхней трети кома.

Ближайшая плановая проверка по прежнему календарю: 28.11.2026. Полив только по состоянию.$md$),
('a9887e2d-5ffa-5c47-b167-4b67a5745ff0', 'EN', 'Amaryllis without drainage', $md$**Identification:** Hippeastrum hybrid (sold as “amaryllis”). Identified from the label · **Inspection:** 22.11.2026

### What this plant is
A bulbous plant: after flowering it may go dormant. Dry papery outer scales on a firm bulb are normal.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | While there is no active growth, keep it in dry, stable conditions. Avoid chilling it below what the bulb tolerates. |
| Observations | The bulb has not produced leaves or a flower stalk for about 2–3 months. The outer scales are dry, and the bulb stayed firm to the touch. Dormancy is likely, but viability cannot be confirmed from a single photo. |
| Soil and drainage | Soil mostly dry. Drainage: NO holes. |
| Assessment / risks | The firm bulb does not look rotten so far. The main danger is the decorative pot without holes. Two to three months without leaves may correspond to dormancy. |

### Already done
Checked: the decorative stone pot has NO drainage holes, and the soil is dry at the top. It was decided not to water until the repotting has been settled.

### Recommended improvements
By 22.12.2026, repot it into a separate, moderately sized pot with holes. Do not drench the dry dormant bulb. If it turns soft or starts to smell, inspect it earlier.

**Repotting:** By 22.12.2026

### Care updates
- 17.11.2026: last actual watering recorded in the photo notes sheet.
- 22.11.2026: listed among the priority tasks from the inspection — hippeastrum in a decorative container without holes, repot by 22.12.2026.
- 30.11.2026: next check according to the photo notes sheet.
- 02.12.2026: repotting target set to 16.12.2026 because the container has no drainage.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 18–24 °C during active growth. In true dormancy, a guide of 10–15 °C, frost-free. |
| Air humidity | No need to raise it: 35–60%, with ventilation. |
| Light | Bright light is not essential during dormancy. When a shoot appears, move the plant into the light. |
| Soil / container | Loose soil for bulbs and drainage holes. The top third of the bulb is usually left above the soil. |

### Watering frequency by season
*The number of days is a typical guide to the interval between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | Only with active leaves: ~7–14 days after partial drying |
| Summer (June–August) | During active growth: ~5–10 days, monitor the soil |
| Autumn (September–November) | As the foliage shrinks or dies back, gradually reduce watering |
| Winter (December–February) | Dormancy: no regular watering. During active growth, go by the soil |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | As long as there are no leaves or shoot and the pot has NO holes, do not water. Check the firmness of the bulb once a week. Repotting is planned first. |
| Method | For now, no watering through and no soaking. After repotting into a pot with drainage, and once growth appears, carefully moisten the substrate along the pot wall, not into the neck of the bulb. |
| Amount / water | 0 ml until repotting. Once growth appears, start with ~50–100 ml in a pot of ~15–18 cm and increase as needed until a little water drains out. Water at 20–23 °C. |
| After watering | After repotting, do not keep the base of the bulb wet. If the bulb has softened or there is a smell, inspect it earlier. Do not wait for the calendar date. |

### Check after care
Firmness of the bulb and signs of a new shoot. Softness and an unpleasant smell are a reason to check earlier. Repot no later than 22.12.2026.

Next planned check according to the previous calendar: 30.11.2026. Water only according to the plant's condition.$md$),
('a9887e2d-5ffa-5c47-b167-4b67a5745ff0', 'DE', 'Ritterstern ohne Drainage', $md$**Bestimmung:** Hippeastrum-Hybride (im Handel als Amaryllis). Anhand des Etiketts bestimmt · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Eine Zwiebelpflanze: Nach der Blüte kann sie in die Ruhezeit gehen. Trockene Hüllschuppen an einer festen Zwiebel sind normal.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Solange kein aktives Wachstum da ist, trocken und unter stabilen Bedingungen halten. Abkühlung unter das für die Zwiebel verträgliche Maß vermeiden. |
| Beobachtungen | Die Zwiebel hat seit etwa 2–3 Monaten weder Blätter noch einen Blütenschaft gebildet. Die äußeren Schuppen sind trocken, beim Abtasten blieb die Zwiebel fest. Eine Ruhezeit ist wahrscheinlich, die Lebensfähigkeit lässt sich mit einem einzigen Foto nicht bestätigen. |
| Erde und Drainage | Erde überwiegend trocken. Drainage: KEINE Löcher. |
| Bewertung / Risiken | Die feste Zwiebel wirkt bisher nicht verfault. Hauptgefahr ist der Ziertopf ohne Löcher. Zwei bis drei Monate ohne Blätter können einer Ruhezeit entsprechen. |

### Bereits erledigt
Geprüft: Der steinerne Ziertopf hat KEINE Abzugslöcher, oben ist die Erde trocken. Es wurde beschlossen, bis zur Entscheidung über das Umtopfen nicht zu gießen.

### Empfohlene Verbesserungen
Bis 22.12.2026 in einen eigenen, mäßig großen Topf mit Löchern umtopfen. Die trockene ruhende Zwiebel nicht durchnässen. Wird sie weich oder riecht sie, früher nachsehen.

**Umtopfen:** Bis 22.12.2026

### Pflege-Updates
- 17.11.2026: letzte tatsächliche Wassergabe laut Blatt der Fotonotizen.
- 22.11.2026: in der Liste vorrangiger Arbeiten aus der Inspektion — Ritterstern im Ziergefäß ohne Löcher, Umtopfen bis 22.12.2026.
- 30.11.2026: nächste Kontrolle laut Blatt der Fotonotizen.
- 02.12.2026: Richttermin für das Umtopfen auf 16.12.2026 gesetzt, da das Gefäß keine Drainage hat.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Bei aktivem Wachstum 18–24 °C. In echter Ruhezeit Richtwert 10–15 °C, frostfrei. |
| Luftfeuchtigkeit | Muss nicht eigens erhöht werden: 35–60%, mit Lüftung. |
| Licht | In der Ruhezeit ist helles Licht nicht nötig. Sobald ein Trieb erscheint, die Pflanze ans Licht stellen. |
| Erde / Gefäß | Lockere Erde für Zwiebelpflanzen und Abzugslöcher. Das obere Drittel der Zwiebel bleibt meist über der Erde. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert für den Abstand zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Plan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | Nur mit aktiven Blättern: ~7–14 Tage nach teilweisem Abtrocknen |
| Sommer (Juni–August) | Bei aktivem Wachstum: ~5–10 Tage, Erde kontrollieren |
| Herbst (September–November) | Wenn das Laub weniger wird oder abstirbt, das Gießen schrittweise reduzieren |
| Winter (Dezember–Februar) | Ruhezeit: kein regelmäßiges Gießen. Bei aktivem Wachstum nach der Erde richten |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Solange keine Blätter und kein Trieb da sind und der Topf KEINE Löcher hat, nicht gießen. Die Festigkeit der Zwiebel einmal pro Woche prüfen. Zuerst ist das Umtopfen geplant. |
| Methode | Jetzt kein Durchgießen und kein Tauchbad. Nach dem Umtopfen in einen Topf mit Drainage und bei beginnendem Wachstum das Substrat vorsichtig am Topfrand befeuchten, nicht in den Zwiebelhals. |
| Menge / Wasser | Bis zum Umtopfen 0 ml. Nach Wachstumsbeginn mit ~50–100 ml in einem Topf von ~15–18 cm beginnen und nach Bedarf steigern, bis etwas Wasser abläuft. Wasser 20–23 °C. |
| Nach dem Gießen | Nach dem Umtopfen die Zwiebelbasis nicht nass halten. Ist die Zwiebel weich geworden oder riecht sie, früher nachsehen. Nicht auf den Kalendertermin warten. |

### Kontrolle nach der Pflege
Festigkeit der Zwiebel und Anzeichen eines neuen Triebs. Weichheit und unangenehmer Geruch sind ein Grund, früher zu prüfen. Umtopfen spätestens 22.12.2026.

Nächste geplante Kontrolle laut bisherigem Kalender: 30.11.2026. Gießen nur nach Zustand.$md$),
('a9887e2d-5ffa-5c47-b167-4b67a5745ff0', 'RU', 'Гиппеаструм без дренажа', $md$**Идентификация:** Гибрид Hippeastrum (в продаже — «амариллис»). Определено по этикетке · **Осмотр:** 22.11.2026

### Что это за растение
Луковичное растение: после цветения может уходить в период покоя. Сухие покровные чешуи у твёрдой луковицы нормальны.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Пока без активного роста держать в сухих, стабильных условиях. Избегать охлаждения ниже допустимого для луковицы. |
| Наблюдения | Луковица не выпускала листья и цветонос около 2–3 месяцев. Сухие наружные чешуи, при ощупывании луковица оставалась твёрдой. Вероятен период покоя, жизнеспособность нельзя подтвердить одной фотографией. |
| Грунт и дренаж | Грунт преимущественно сухой. Дренаж: НЕТ отверстий. |
| Оценка / риски | Твёрдая луковица пока не выглядит сгнившей. Главная опасность — декоративный горшок без отверстий. Два-три месяца без листьев могут соответствовать покою. |

### Что уже сделано
Проверено: у каменного декоративного горшка НЕТ дренажных отверстий, в верхней части грунт сухой. Решено не поливать до решения с пересадкой.

### Что рекомендуется улучшить
Пересадить до 22.12 в отдельный горшок с отверстиями и умеренным размером. Не заливать сухую покоящуюся луковицу. При появлении мягкости/запаха осмотреть раньше.

**Пересадка:** До 22.12.2026

### Обновления ухода
- 17.11.2026: последний фактический полив по листу «Фото и наблюдения».
- 22.11.2026: в списке первоочередных работ по осмотру — гиппеаструм в декоративной ёмкости без отверстий, пересадка до 22.12.2026.
- 30.11.2026: следующая проверка по листу «Фото и наблюдения».
- 02.12.2026: ориентир пересадки — 16 декабря, ёмкость без дренажа.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | При активном росте 18–24 °C. При настоящем покое ориентир 10–15 °C, без заморозков. |
| Влажность воздуха | Специально повышать не нужно: 35–60%, с вентиляцией. |
| Освещение | При покое яркий свет не обязателен. При появлении ростка перенести на свет. |
| Грунт / ёмкость | Рыхлая почва для луковичных, сливные отверстия. Верхнюю треть луковицы обычно оставляют над почвой. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | Только при активных листьях: ~7–14 дней после частичного просыхания |
| Лето (июнь–август) | При активном росте: ~5–10 дней, контролировать грунт |
| Осень (сентябрь–ноябрь) | С сокращением/отмиранием листвы постепенно уменьшать полив |
| Зима (декабрь–февраль) | Покой: без регулярного полива. При активном росте ориентироваться по грунту |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Пока нет листьев/ростка и горшок НЕ имеет отверстий — не поливать. Проверять твёрдость луковицы раз в неделю. Сначала запланирована пересадка. |
| Способ | Сейчас — никакого пролива/погружения. После пересадки в горшок с дренажом и при появлении роста осторожно увлажнять субстрат вдоль стенки, не в шейку луковицы. |
| Количество / вода | До пересадки 0 мл. После появления роста начать с ~50–100 мл в горшке ~15–18 см и увеличивать по потребности до слабого стока. Вода 20–23 °C. |
| После полива | После пересадки не держать основание луковицы мокрым. Если луковица размягчилась/появился запах, осмотреть раньше. Не ждать календарной даты. |

### Контроль после ухода
Твёрдость луковицы и признаки нового ростка. Мягкость и неприятный запах — повод проверить раньше. Пересадка не позже 22.12.

Ближайшая плановая проверка по прежнему календарю: 30.11.2026. Полив только по состоянию.$md$),
('930197fd-0a8d-5b47-b250-f4f834c0f2f7', 'EN', 'Amaryllis with leaves', $md$**Identification:** Hippeastrum hybrid (sold as “amaryllis”). The same group, judging by the bulb and leaves · **Inspection:** 22.11.2026

### What this plant is
A bulbous plant in its leafy stage. It is the green leaves that let it build up reserves for the next flowering.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | On the kitchen windowsill — bright enough, but there is a radiator underneath. Avoid overheating the base. |
| Observations | Healthy, broad green leaves, and the plant looks noticeably better than hippeastrum No. 5. Many roots have grown out through the bottom holes. |
| Soil and drainage | The surface has dried. Drainage: yes. |
| Assessment / risks | It is in the leaf stage now, with many roots outside the pot: a sign that it is pot-bound, but not an emergency in itself. |

### Already done
The inner plastic pot with a drain was checked. Do not trim the roots growing out of the drainage holes for now.

### Recommended improvements
Do not cut the roots growing out of the holes before spring. When potting on in spring, choose a pot 2–3 cm wider. Do not force a dormant period while the leaves are actively growing.

**Repotting:** Spring 2027

### Care updates
- 23.11.2026: watered as recommended, volume not reported. Soil at the 22.11.2026 inspection: the surface had dried. Moisture after watering was not measured, check on 30.11.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 18–24 °C in the leaf stage. 10–15 °C during dormancy, with a dry substrate. |
| Air humidity | 35–60%. Avoid overheating above the radiator. |
| Light | The brightest possible windowsill without a hot, dry airflow. |
| Soil / container | Nutrient-rich, loose soil. A pot only slightly wider than the bulb, with holes. |

### Watering frequency by season
*The number of days is a typical guide to the interval between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | With leaves 7–12 days, check twice a week |
| Summer (June–August) | With leaves 5–9 days, check every 3–4 days |
| Autumn (September–November) | Reduce gradually when the leaves turn yellow, 7–14 days while growing |
| Winter (December–February) | If the leaves are active: ~10–18 days. If dormant, no regular watering is needed |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | Check about every 5–7 days. While the leaves are green, water once the top 2–4 cm have dried, provided there is no excess moisture lower down. |
| Method | Take the plastic pot out of the cachepot and water along the edge, avoiding the neck of the bulb. The water should run out through the holes and not sit at the bottom. |
| Amount / water | For a pot of ~14–16 cm, start with 120–180 ml. The total guide is ~150–280 ml until a little water drains out. Water at 20–23 °C. |
| After watering | Wait 10–20 minutes and pour the remaining water out of the cachepot. Do not cut healthy roots growing out of the bottom. Assess potting on in spring. |

### Check after care
The state of the leaves and how fast the soil dries. In spring, assess potting on into a pot 2–3 cm wider.

Next planned check according to the previous calendar: 30.11.2026. Water only according to the plant's condition.$md$),
('930197fd-0a8d-5b47-b250-f4f834c0f2f7', 'DE', 'Ritterstern mit Blättern', $md$**Bestimmung:** Hippeastrum-Hybride (im Handel als Amaryllis). Dieselbe Gruppe nach Aussehen von Zwiebel und Blättern · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Eine Zwiebelpflanze im Blattstadium. Gerade die grünen Blätter ermöglichen es, Reserven für die nächste Blüte anzulegen.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Auf der Küchenfensterbank — hell genug, aber darunter ist ein Heizkörper. Überhitzung der Basis vermeiden. |
| Beobachtungen | Lebende, breite grüne Blätter, die Pflanze sieht deutlich besser aus als Ritterstern Nr. 5. Durch die unteren Löcher sind viele Wurzeln herausgewachsen. |
| Erde und Drainage | Oberfläche abgetrocknet. Drainage: vorhanden. |
| Bewertung / Risiken | Derzeit Blattstadium und viele Wurzeln außerhalb des Topfes: ein Zeichen von Platzmangel, aber für sich genommen kein Notfall. |

### Bereits erledigt
Der innere Kunststofftopf mit Abfluss wurde geprüft. Die Wurzeln aus den Abzugslöchern vorerst nicht abschneiden.

### Empfohlene Verbesserungen
Bis zum Frühjahr die Wurzeln aus den Löchern nicht abschneiden. Beim Umsetzen im Frühjahr einen 2–3 cm breiteren Topf nehmen. Keine Ruhezeit einleiten, solange die Blätter aktiv wachsen.

**Umtopfen:** Frühjahr 2027

### Pflege-Updates
- 23.11.2026: nach Empfehlung gegossen, Menge nicht mitgeteilt. Erde bei der Inspektion am 22.11.2026: Oberfläche abgetrocknet. Die Feuchte nach dem Gießen wurde nicht gemessen, Kontrolle am 30.11.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Im Blattstadium 18–24 °C. In der Ruhezeit 10–15 °C bei trockenem Substrat. |
| Luftfeuchtigkeit | 35–60%. Überhitzung über dem Heizkörper vermeiden. |
| Licht | Möglichst helle Fensterbank ohne heißen, trockenen Luftstrom. |
| Erde / Gefäß | Nährstoffreiche, lockere Erde. Topf nur wenig breiter als die Zwiebel, mit Löchern. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert für den Abstand zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Plan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | Mit Blättern 7–12 Tage, 2-mal pro Woche prüfen |
| Sommer (Juni–August) | Mit Blättern 5–9 Tage, alle 3–4 Tage prüfen |
| Herbst (September–November) | Bei vergilbenden Blättern schrittweise reduzieren, bei Wachstum 7–14 Tage |
| Winter (Dezember–Februar) | Wenn die Blätter aktiv sind: ~10–18 Tage. In der Ruhezeit ist regelmäßiges Gießen nicht nötig |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Etwa alle 5–7 Tage prüfen. Solange die Blätter grün sind, nach dem Abtrocknen der oberen 2–4 cm gießen, wenn es weiter unten nicht zu nass ist. |
| Methode | Den Kunststofftopf aus dem Übertopf nehmen und am Rand entlang gießen, dabei den Zwiebelhals aussparen. Das Wasser soll durch die Löcher ablaufen und sich nicht am Boden stauen. |
| Menge / Wasser | Für einen Topf von ~14–16 cm mit 120–180 ml beginnen. Richtwert insgesamt ~150–280 ml bis zu leichtem Ablauf. Wasser 20–23 °C. |
| Nach dem Gießen | 10–20 Minuten warten und den Rest aus dem Übertopf ausgießen. Gesunde Wurzeln, die unten herauswachsen, nicht abschneiden. Im Frühjahr das Umsetzen beurteilen. |

### Kontrolle nach der Pflege
Zustand der Blätter und Geschwindigkeit des Abtrocknens. Im Frühjahr das Umsetzen in einen 2–3 cm breiteren Topf prüfen.

Nächste geplante Kontrolle laut bisherigem Kalender: 30.11.2026. Gießen nur nach Zustand.$md$),
('930197fd-0a8d-5b47-b250-f4f834c0f2f7', 'RU', 'Гиппеаструм с листьями', $md$**Идентификация:** Гибрид Hippeastrum (в продаже — «амариллис»). Та же группа по виду луковицы и листьев · **Осмотр:** 22.11.2026

### Что это за растение
Луковичное растение на стадии облиствения. Именно зелёные листья позволяют накопить ресурсы для следующего цветения.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | На кухонном подоконнике — достаточно светло, но под ним радиатор. Избегать перегрева основания. |
| Наблюдения | Живые широкие зелёные листья, растение выглядит заметно лучше, чем гиппеаструм №5. Через нижние отверстия вышло много корней. |
| Грунт и дренаж | Поверхность подсохшая. Дренаж: есть. |
| Оценка / риски | Сейчас листовая стадия и много корней за пределами горшка: признак тесноты, но само по себе не авария. |

### Что уже сделано
Проверен внутренний пластиковый горшок со сливом. Корни из дренажа пока не обрезать.

### Что рекомендуется улучшить
До весны не резать корни из отверстий. При весенней перевалке взять горшок на 2–3 см шире. Не инициировать период покоя, пока листья активно растут.

**Пересадка:** Весна 2027

### Обновления ухода
- 23.11.2026: полито по рекомендациям, объём не сообщён. Состояние грунта на осмотре 22.11: поверхность подсохшая. Влажность после полива не измерялась, контроль 30.11.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Листовая стадия 18–24 °C. При покое 10–15 °C при сухом субстрате. |
| Влажность воздуха | 35–60%, избегать перегрева над радиатором. |
| Освещение | Максимально светлый подоконник без жаркого сухого потока. |
| Грунт / ёмкость | Питательный рыхлый грунт. Горшок лишь немного шире луковицы, с отверстиями. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | При листьях 7–12 дней, проверить 2 раза в неделю |
| Лето (июнь–август) | При листьях 5–9 дней, проверять каждые 3–4 дня |
| Осень (сентябрь–ноябрь) | При пожелтении листьев постепенно снижать, при росте 7–14 дней |
| Зима (декабрь–февраль) | Если листья активны: ~10–18 дней. Если покой — регулярный полив не нужен |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Проверять примерно раз в 5–7 дней. Пока листья зелёные, полить после подсыхания верхних 2–4 см, если ниже нет переувлажнения. |
| Способ | Достать пластиковый горшок из кашпо, полить вдоль края, обходя шейку луковицы. Вода должна пройти через отверстия, а не задерживаться на дне. |
| Количество / вода | Для горшка ~14–16 см начать со 120–180 мл. Ориентир суммарно ~150–280 мл до небольшого стока. Вода 20–23 °C. |
| После полива | Подождать 10–20 минут и вылить остатки из кашпо. Не обрезать здоровые корни, выходящие снизу. Весной оценить перевалку. |

### Контроль после ухода
Состояние листьев и скорость просыхания. Весной оценить перевалку на 2–3 см шире.

Ближайшая плановая проверка по прежнему календарю: 30.11.2026. Полив только по состоянию.$md$),
('acf7c439-fa4c-5d63-993a-2a71fc7f126e', 'EN', 'Mini Phalaenopsis orchid', $md$**Identification:** Phalaenopsis hybrid (miniature form). The group is clear, the exact hybrid is unknown · **Inspection:** 22.11.2026

### What this plant is
Mini Phalaenopsis: the same needs as a full-size orchid, but the small volume of bark can dry out faster.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | The kitchen windowsill is bright enough. Protect it from the direct hot air flow of the radiator and from cold drafts when the room is aired. |
| Observations | The miniature Phalaenopsis looks good and keeps flowering, with no visible mould on the bark or roots. It was repotted earlier. |
| Soil and drainage | Bark dry (at inspection). There is an inner pot |
| Assessment / risks | At inspection flowering and alive, with no visible patches of mould. A dry surface does not mean dry roots. |

### Already done
The substrate looked dry at inspection, watering was postponed until the roots are checked.

### Recommended improvements
Keep it in a bright spot, protected from the radiator. Check the roots inside before watering, do not overwater to prolong flowering.

**Repotting:** Not urgent

### Care updates
- 23.11.2026: watered as recommended, volume not reported. Soil at the 22.11 inspection: bark dry (at inspection). Moisture after watering was not measured, check on 30.11.2026.
- 01.12.2026: moisture check — the substrate was still moist, watering skipped. Recheck in a few days, not on a fixed schedule — next check on 05.12.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 20–27 °C, in winter preferably 18–23 °C without chilling at the window. |
| Air humidity | 45–65%, with ventilation. |
| Light | Bright but diffused light. Do not move the plant without reason while it is flowering. |
| Soil / container | Fine to medium orchid bark, inner pot with drainage holes. |

### Watering frequency by season
*The number of days is a typical guide between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 5–8 days, look at the roots after 3–4 days |
| Summer (June–August) | 3–7 days in hot weather, look after 2–3 days |
| Autumn (September–November) | 6–10 days, look every 3–4 days |
| Winter (December–February) | 8–15 days, look every 4–6 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | During flowering, look after 4–6 days. Dry bark on top is not enough: the inner roots must turn mostly silvery and the condensation must disappear. |
| Method | Take the mini pot out separately, pour water through the bark or soak it to half its height for 3–5 minutes. Do not wet the flowers or the centre of the rosette. |
| Amount / water | Mini pot ~6–9 cm: roughly 60–120 ml when pouring through, when soaking go by the water level. Water 22–25 °C, soft. |
| After watering | Let it drain for 15 minutes, then put it back into a dry cachepot. If the roots are still green, skip watering even if the calendar shows a check. |

### Check after care
Condition of the flowers, silvery colour of the roots, condensation in the clear pot, no standing water.

Next planned check according to the previous calendar: 30.11.2026. Water only according to condition.$md$),
('acf7c439-fa4c-5d63-993a-2a71fc7f126e', 'DE', 'Mini-Schmetterlingsorchidee', $md$**Bestimmung:** Phalaenopsis-Hybride (Miniaturform). Gruppe klar, genaue Hybride unbekannt · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Mini-Phalaenopsis: dieselben Ansprüche wie eine große Orchidee, aber das kleine Rindenvolumen kann schneller austrocknen.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Die Küchenfensterbank ist hell genug. Vor dem direkten heißen Luftstrom der Heizung und vor kalter Zugluft beim Lüften schützen. |
| Beobachtungen | Die Mini-Phalaenopsis sieht gut aus und blüht weiter, kein sichtbarer Schimmel auf Rinde und Wurzeln. Sie wurde früher umgetopft. |
| Erde und Drainage | Rinde trocken (laut Inspektion). Ein Innentopf ist vorhanden |
| Bewertung / Risiken | Bei der Inspektion blühend und lebendig, ohne sichtbare Schimmelherde. Eine trockene Oberfläche bedeutet nicht, dass die Wurzeln trocken sind. |

### Bereits erledigt
Das Substrat wirkte bei der Inspektion trocken, das Gießen wurde bis zur Wurzelkontrolle verschoben.

### Empfohlene Verbesserungen
Am hellen Standort lassen, vor der Heizung geschützt. Vor dem Gießen die Wurzeln im Inneren prüfen, nicht übergießen, um die Blüte zu verlängern.

**Umtopfen:** Nicht dringend

### Pflege-Updates
- 23.11.2026: nach Empfehlung gegossen, Menge nicht mitgeteilt. Substrat bei der Inspektion am 22.11: Rinde trocken (laut Inspektion). Feuchte nach dem Gießen nicht gemessen, Kontrolle am 30.11.2026.
- 01.12.2026: Feuchtekontrolle — Substrat noch feucht, Gießen ausgelassen. Erneute Kontrolle in einigen Tagen, nicht nach festem Plan — nächste Kontrolle am 05.12.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | 20–27 °C, im Winter besser 18–23 °C ohne Auskühlen am Fenster. |
| Luftfeuchtigkeit | 45–65%, mit Belüftung. |
| Licht | Helles, aber diffuses Licht. Während der Blüte nicht ohne Grund umstellen. |
| Erde / Gefäß | Orchideenrinde in feiner/mittlerer Körnung, Innentopf mit Abzugslöchern. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Plan. Die erste Kontrolle und saisonale Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 5–8 Tage, Wurzeln nach 3–4 Tagen ansehen |
| Sommer (Juni–August) | 3–7 Tage bei Hitze, nach 2–3 Tagen ansehen |
| Herbst (September–November) | 6–10 Tage, alle 3–4 Tage ansehen |
| Winter (Dezember–Februar) | 8–15 Tage, alle 4–6 Tage ansehen |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Während der Blüte nach 4–6 Tagen ansehen. Trockene Rinde oben reicht nicht: Die inneren Wurzeln müssen überwiegend silbrig werden und das Kondenswasser verschwinden. |
| Methode | Das Mini-Töpfchen einzeln herausnehmen, durch die Rinde gießen oder 3–5 Minuten bis zur halben Topfhöhe ins Tauchbad stellen. Blüten und Rosettenherz nicht benetzen. |
| Menge / Wasser | Mini-Topf ~6–9 cm: etwa 60–120 ml zum Durchgießen, beim Tauchbad nach dem Wasserstand richten. Wasser 22–25 °C, weich. |
| Nach dem Gießen | 15 Minuten abtropfen lassen, dann in den trockenen Übertopf. Sind die Wurzeln noch grün, das Gießen auslassen, auch wenn im Kalender eine Kontrolle steht. |

### Kontrolle nach der Pflege
Erhalt der Blüten, silbrige Färbung der Wurzeln, Kondenswasser im durchsichtigen Töpfchen, kein stehendes Wasser.

Nächste geplante Kontrolle laut bisherigem Kalender: 30.11.2026. Gießen nur nach Zustand.$md$),
('acf7c439-fa4c-5d63-993a-2a71fc7f126e', 'RU', 'Мини-орхидея фаленопсис', $md$**Идентификация:** Phalaenopsis, гибрид (миниатюрная форма). Группа ясна, точный гибрид неизвестен · **Осмотр:** 22.11.2026

### Что это за растение
Мини-фаленопсис: те же потребности, что у большой орхидеи, но маленький объём коры может быстрее высыхать.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Кухонный подоконник достаточно светлый. Защитить от прямого горячего потока батареи и холодных потоков при проветривании. |
| Наблюдения | Миниатюрный фаленопсис хорошо выглядит и продолжает цвести, нет явной плесени на коре и корнях. Ранее был пересажен. |
| Грунт и дренаж | Кора сухая (по осмотру). Есть внутренний горшок |
| Оценка / риски | По осмотру цветущая, живая, без явных очагов плесени. Сухость поверхности не равнозначна сухости корней. |

### Что уже сделано
Субстрат на осмотре выглядел сухим, полив отложен до проверки корней.

### Что рекомендуется улучшить
Оставить на освещённом месте при защите от батареи. Проверить корни внутри перед поливом, не заливать ради продления цветения.

**Пересадка:** Нет срочной

### Обновления ухода
- 23.11.2026: полито по рекомендациям, объём не сообщён. Состояние грунта на осмотре 22.11: кора сухая (по осмотру). Влажность после полива не измерялась, контроль 30.11.2026.
- 01.12.2026: контроль влажности — субстрат ещё влажный, полив пропущен. Повторная проверка — через несколько дней, не по фиксированному графику, перепроверить 05.12.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | 20–27 °C, зимой лучше 18–23 °C без охлаждения у окна. |
| Влажность воздуха | 45–65%, с вентиляцией. |
| Освещение | Яркий, но рассеянный свет. Во время цветения не переставлять без причины. |
| Грунт / ёмкость | Кора для орхидей мелкой/средней фракции, внутренний горшок с отверстиями. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 5–8 дней, смотреть корни через 3–4 дня |
| Лето (июнь–август) | 3–7 дней в жару, смотреть через 2–3 дня |
| Осень (сентябрь–ноябрь) | 6–10 дней, смотреть каждые 3–4 дня |
| Зима (декабрь–февраль) | 8–15 дней, смотреть каждые 4–6 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Во время цветения смотреть через 4–6 дней. Сухая кора сверху не достаточна: внутренние корни должны стать преимущественно серебристыми, а конденсат исчезнуть. |
| Способ | Отдельно вынуть мини-горшочек, пролить по коре или погрузить на 1/2 его высоты на 3–5 минут, цветы и центр розетки не мочить. |
| Количество / вода | Мини-горшок ~6–9 см: ориентировочно 60–120 мл для пролива, при погружении использовать уровень воды. Вода 22–25 °C, мягкая. |
| После полива | Стекание 15 минут, затем сухое кашпо. При корнях ещё зелёных полив пропустить, даже если в календаре стоит проверка. |

### Контроль после ухода
Сохранность цветов, серебристость корней, конденсат в прозрачном горшочке, отсутствие стоячей воды.

Ближайшая плановая проверка по прежнему календарю: 30.11.2026. Полив только по состоянию.$md$),
('d9385519-3c7f-5563-8daa-42a6c92161bb', 'EN', 'Potted chrysanthemum', $md$**Identification:** Chrysanthemum indicum (according to the label, cultivar group unclear). Name taken from the label, the species hybrid is not proven · **Inspection:** 22.11.2026

### What this plant is
A short-day flowering perennial for garden and pot. After the main flowering it can become bare. It tolerates heat above a radiator and a dense, compacted root ball poorly.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | A bright, cool spot. Do not let it overheat above the radiator. |
| Observations | The chrysanthemum, bought 2–3 months ago, quickly lost its flowers. Many wilted leaves, a white coating on top. The root ball is a single dense, springy mass, the roots on the outside have no obvious smell of rot. |
| Soil and drainage | Very dense, springy and rather dry root ball. There is a plastic pot |
| Assessment / risks | A dense, dry-looking root ball and limpness can mean uneven wetting. The white coating points to surface problems, it does not prove root rot. |

### Already done
The whitish surface layer was removed, some of the dried shoots were cut back, the plant was taken out and examined. Watering by soaking is planned after checking how dry the root ball is.

### Recommended improvements
Once the root ball is confirmed dry — a short, controlled soak, then let it drain completely. Repot by 22.12 without tearing the roots badly, check that new buds recover.

**Repotting:** By 22.12.2026

### Care updates
- 23.11.2026: watered as recommended, volume not reported. Soil at the 22.11 inspection: very dense, springy and rather dry root ball. Moisture after watering was not measured, check on 27.11.2026.
- 01.12.2026: watering confirmed, volume of water not stated, soil condition at watering not specified. Next check on 03.12.2026.
- 02.12.2026: target date for repotting — 10.12.2026, very dense substrate.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | During growth and flowering preferably 12–20 °C. If the plant is kept over winter, cool at 5–12 °C, without the root ball freezing. |
| Air humidity | 40–60%, the air must circulate. |
| Light | A bright, cool window, not above an actively hot radiator. |
| Soil / container | A light, fertile mix with some perlite, pot with drainage holes. |

### Watering frequency by season
*The number of days is a typical guide between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | During growth 3–7 days, check every 1–2 days |
| Summer (June–August) | In hot weather 2–5 days, check daily |
| Autumn (September–November) | With active leaves 4–8 days, check 2–3 times a week |
| Winter (December–February) | In cool dormancy only after partial drying, often 10–21+ days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | At inspection the dense root ball was rather dry. If the next check finds it dry right through, give it one restorative soaking. Then check every 3–4 days. |
| Method | Take out the plastic pot. Stand it in a basin with 2–3 cm of water for 8–12 minutes and check that it has soaked through. If the centre is still dry, repeat briefly, do not leave it standing for hours. |
| Amount / water | Fill the tray so that the water level is 2–3 cm. It should absorb roughly ~200–350 ml, but in practice judge by the weight of the root ball. Water 18–22 °C. |
| After watering | After soaking, let it drain for at least 20–30 minutes. If the root ball stays dense, constantly limp or wet for several days, repotting and the roots matter more than another watering. |

### Check after care
Recovery of turgor after the actual watering, appearance of new shoots, condition of the dense root ball.

Next planned check according to the previous calendar: 27.11.2026. Water only according to condition.$md$),
('d9385519-3c7f-5563-8daa-42a6c92161bb', 'DE', 'Topf-Chrysantheme / Indische Chrysantheme', $md$**Bestimmung:** Chrysanthemum indicum (laut Etikett, Sortengruppe ungeklärt). Name vom Etikett, Arthybride nicht belegt · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Eine blühende Kurztagsstaude für Garten und Topf. Nach der Hauptblüte kann sie verkahlen. Hitze über der Heizung und einen dichten, verdichteten Wurzelballen verträgt sie schlecht.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Heller, kühler Standort, nicht über dem Heizkörper überhitzen. |
| Beobachtungen | Die vor 2–3 Monaten gekaufte Chrysantheme hat schnell ihre Blüten verloren. Viele welke Blätter, weißer Belag oben. Der Ballen ist ein einziger dichter, elastischer Block, die Wurzeln außen ohne deutlichen Fäulnisgeruch. |
| Erde und Drainage | Sehr dichter, elastischer und eher trockener Wurzelballen. Ein Kunststofftopf ist vorhanden |
| Bewertung / Risiken | Ein dichter, trocken wirkender Wurzelballen und Schlaffheit können auf ungleichmäßiges Durchfeuchten hindeuten. Der weiße Belag weist auf Probleme an der Oberfläche hin, beweist aber keine Wurzelfäule. |

### Bereits erledigt
Die weißliche Oberfläche wurde entfernt, ein Teil der vertrockneten Triebe zurückgeschnitten, die Pflanze herausgenommen und untersucht. Ein Tauchbad ist nach der Prüfung der Ballentrockenheit geplant.

### Empfohlene Verbesserungen
Ist der trockene Ballen bestätigt — ein kurzes, kontrolliertes Tauchbad, dann vollständig abtropfen lassen. Bis 22.12 umtopfen, ohne die Wurzeln stark zu zerreißen, und prüfen, ob sich neue Knospen bilden.

**Umtopfen:** Bis 22.12.2026

### Pflege-Updates
- 23.11.2026: nach Empfehlung gegossen, Menge nicht mitgeteilt. Substrat bei der Inspektion am 22.11: sehr dichter, elastischer und eher trockener Ballen. Feuchte nach dem Gießen nicht gemessen, Kontrolle am 27.11.2026.
- 01.12.2026: Gießen bestätigt, Wassermenge nicht angegeben, Zustand des Substrats beim Gießen nicht näher beschrieben. Nächste Kontrolle am 03.12.2026.
- 02.12.2026: Richttermin fürs Umtopfen — 10.12.2026, sehr dichtes Substrat.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Während Wachstum und Blüte bevorzugt 12–20 °C. Wird die Pflanze überwintert, kühl bei 5–12 °C, ohne dass der Ballen durchfriert. |
| Luftfeuchtigkeit | 40–60%, die Luft muss zirkulieren. |
| Licht | Helles, kühles Fenster, nicht über einem aktiv heißen Heizkörper. |
| Erde / Gefäß | Leichte, nährstoffreiche Mischung mit etwas Perlite, Topf mit Abzugslöchern. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Plan. Die erste Kontrolle und saisonale Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | Im Wachstum 3–7 Tage, alle 1–2 Tage prüfen |
| Sommer (Juni–August) | Bei Hitze 2–5 Tage, täglich prüfen |
| Herbst (September–November) | Bei aktiven Blättern 4–8 Tage, 2–3-mal pro Woche prüfen |
| Winter (Dezember–Februar) | In kühler Ruhe erst nach teilweisem Abtrocknen, oft 10–21+ Tage |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Der dichte Ballen war bei der Inspektion eher trocken. Ist er bei der nächsten Kontrolle durch und durch trocken, einmalig wiederherstellend durchfeuchten. Danach alle 3–4 Tage prüfen. |
| Methode | Den Kunststofftopf herausnehmen. Für 8–12 Minuten in eine Schüssel mit 2–3 cm Wasser stellen und prüfen, ob er sich vollgesogen hat. Ist die Mitte noch trocken, kurz wiederholen, nicht stundenlang stehen lassen. |
| Menge / Wasser | So viel Wasser in die Wanne geben, dass es 2–3 cm hoch steht. Als Richtwert werden ~200–350 ml aufgenommen, tatsächlich aber nach dem Gewicht des Ballens beurteilen. Wasser 18–22 °C. |
| Nach dem Gießen | Nach dem Tauchbad mindestens 20–30 Minuten abtropfen lassen. Bleibt der Ballen dicht, dauerhaft schlaff oder mehrere Tage nass, sind Umtopfen und Wurzeln wichtiger als ein weiteres Gießen. |

### Kontrolle nach der Pflege
Wiederkehrender Turgor nach dem tatsächlichen Gießen, neue Triebe, Zustand des dichten Wurzelballens.

Nächste geplante Kontrolle laut bisherigem Kalender: 27.11.2026. Gießen nur nach Zustand.$md$),
('d9385519-3c7f-5563-8daa-42a6c92161bb', 'RU', 'Хризантема горшечная', $md$**Идентификация:** Chrysanthemum indicum (по этикетке, группа сортов не выяснена). Название с этикетки, видовой гибрид не доказан · **Осмотр:** 22.11.2026

### Что это за растение
Садово-горшечный цветущий многолетник короткого дня. После массового цветения может оголяться, плохо переносит жару над батареей и плотный заплывший ком.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Светлое прохладное место, не перегревать над радиатором. |
| Наблюдения | Купленная 2–3 месяца назад хризантема быстро потеряла цветы. Много увядших листьев, белый налёт сверху. Ком один плотный, упругий, корни снаружи без явного запаха гнили. |
| Грунт и дренаж | Очень плотный, упругий и суховатый ком. Есть пластиковый горшок |
| Оценка / риски | Плотный сухой на вид корневой ком и вялость могут означать неравномерное промачивание, белый налёт указывает на проблемы поверхности, не доказывает корневую гниль. |

### Что уже сделано
Удалена белёсая поверхность, обрезаны часть засохших побегов, растение вынуто и осмотрено. Запланирован полив погружением после проверки сухости кома.

### Что рекомендуется улучшить
После подтверждения сухого кома — короткое контролируемое погружение, затем полный слив. До 22.12 пересадить без сильного разрыва корней, проверить восстановление новых почек.

**Пересадка:** До 22.12.2026

### Обновления ухода
- 23.11.2026: полито по рекомендациям, объём не сообщён. Состояние грунта на осмотре 22.11: очень плотный, упругий и суховатый ком. Влажность после полива не измерялась, контроль 27.11.2026.
- 01.12.2026: полив подтверждён, объём воды не указан, состояние грунта при поливе не уточнено. Следующая проверка 03.12.2026.
- 02.12.2026: ориентир пересадки — 10.12.2026, очень плотный субстрат.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Во время роста и цветения предпочтительно 12–20 °C, зимой при сохранении растения прохладно 5–12 °C, без замерзания кома. |
| Влажность воздуха | 40–60%, воздух должен циркулировать. |
| Освещение | Светлое прохладное окно, не над активно горячим радиатором. |
| Грунт / ёмкость | Лёгкая плодородная смесь, часть перлита, горшок с отверстиями. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | В росте 3–7 дней, проверять каждые 1–2 дня |
| Лето (июнь–август) | В жару 2–5 дней, проверять ежедневно |
| Осень (сентябрь–ноябрь) | При активных листьях 4–8 дней, проверять 2–3 раза в неделю |
| Зима (декабрь–февраль) | В прохладном покое лишь после частичного просыхания, часто 10–21+ дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Плотный ком по осмотру был суховат, при новой проверке насквозь сухого кома выполнить однократное восстановительное увлажнение. Затем проверять каждые 3–4 дня. |
| Способ | Вынуть пластиковый горшок. Поставить в таз с 2–3 см воды на 8–12 минут, проверить пропитывание. При ещё сухом центре можно повторить коротко, не держать часами. |
| Количество / вода | В ванночку налить столько, чтобы уровень был 2–3 см. Ориентир впитывания ~200–350 мл, но фактически контролировать по тяжести кома. Вода 18–22 °C. |
| После полива | После погружения дать стекать минимум 20–30 минут. Если ком остаётся плотным, постоянно вялым или мокрым несколько дней — пересадка/корни важнее нового полива. |

### Контроль после ухода
Восстановление тургора после фактического полива, появление новых побегов, состояние плотного корневого кома.

Ближайшая плановая проверка по прежнему календарю: 27.11.2026. Полив только по состоянию.$md$),
('6023d9d5-0258-5389-bd14-66a0bf9bf431', 'EN', 'Canna lily (tentative)', $md$**Identification:** Canna sp., identification uncertain. Tentative identification from the leaves · **Inspection:** 22.11.2026

### What this plant is
If this is a canna, it grows from a rhizome and uses water actively only in the bright, warm season. In autumn growth may pause. The identification needs to be confirmed on new leaves.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Kitchen windowsill with good light, but with a radiator below it. Avoid strong heating of the leaves. |
| Observations | Presumably a canna. The remaining old leaf is turning yellow/brown at the edge, a young light-green leaf is growing in the centre. |
| Soil and drainage | Dry to 5–6 cm. Pot with a saucer |
| Assessment / risks | A new central leaf has survived — the plant is viable. The drying of the old leaf may be seasonal, but the species is not yet confirmed. |

### Already done
A completely dead leaf was removed. The soil was checked to a depth of about 5–6 cm.

### Recommended improvements
Check whether the central leaf unfurls. Water only when dryness is confirmed deeper than the surface. In spring, clarify the species and the condition of the rhizome.

**Repotting:** Spring 2027

### Care updates
- 23.11.2026: watered as recommended, volume not reported. Soil at the 22.11 inspection: dry to 5–6 cm. Moisture after watering was not measured, check on 30.11.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | If it is a canna: growth at 18–28 °C, rhizome dormancy cool at 8–12 °C without frost. While the new leaf is growing, do not let the plant get chilled. |
| Air humidity | About 40–65%, not a key parameter during dormancy. |
| Light | As bright as possible. Protect the young leaf from the hot air flow of the radiator. |
| Soil / container | If canna is confirmed — a nutritious, loose substrate with good drainage. Do not keep the rhizome in stagnant water. |

### Watering frequency by season
*The number of days is a typical guide between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | During active growth 4–8 days, check twice a week |
| Summer (June–August) | When warm and in active growth 2–5 days, check often |
| Autumn (September–November) | Depending on leaf growth 7–14 days, reduce gradually |
| Winter (December–February) | If growth has stopped, limit watering. With a new leaf, check every 5–7 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | Check every 5–7 days. For the presumed canna with a living central leaf, water when the upper half of the root ball has dried and the bottom is not damp. |
| Method | Water along the inside wall of the pot in two slow passes, not directly into the base of the young leaf. Check that the pot really has drainage holes. |
| Amount / water | For a small terracotta pot of ~12–15 cm, start with 100–150 ml, as a guide ~150–250 ml with free drainage. Water 20–23 °C. |
| After watering | Empty the saucer after 10–20 minutes. If the parts above ground keep dying back and the plant goes dormant, watering is reduced. Do not keep it wet “just in case”. |

### Check after care
Development of the central leaf. If the leaf turns yellow while the base deteriorates, check the roots instead of blindly watering more.

Next planned check according to the previous calendar: 30.11.2026. Water only according to condition.$md$),
('6023d9d5-0258-5389-bd14-66a0bf9bf431', 'DE', 'Blumenrohr (vorläufig)', $md$**Bestimmung:** Canna sp., Bestimmung unsicher. Vorläufige Bestimmung anhand der Blätter · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Falls es eine Canna ist, wächst sie aus einem Rhizom und verbraucht nur in der hellen, warmen Jahreszeit aktiv Wasser. Im Herbst ist eine Wachstumspause möglich. Die Bestimmung muss an neuen Blättern bestätigt werden.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Küchenfensterbank mit gutem Licht, aber darunter ein Heizkörper. Starkes Aufheizen der Blätter vermeiden. |
| Beobachtungen | Vermutlich eine Canna. Das verbliebene alte Blatt wird am Rand gelb/braun, in der Mitte wächst ein junges hellgrünes Blatt. |
| Erde und Drainage | Trocken bis 5–6 cm. Topf mit Untersetzer |
| Bewertung / Risiken | Ein neues mittleres Blatt ist erhalten — die Pflanze ist lebensfähig. Das Eintrocknen des alten Blattes kann jahreszeitlich bedingt sein, die Art ist aber noch nicht bestätigt. |

### Bereits erledigt
Ein vollständig abgestorbenes Blatt wurde entfernt. Die Erde wurde bis etwa 5–6 cm Tiefe geprüft.

### Empfohlene Verbesserungen
Prüfen, ob sich das mittlere Blatt entfaltet. Nur gießen, wenn die Trockenheit nicht nur an der Oberfläche bestätigt ist. Im Frühling Art und Zustand des Rhizoms klären.

**Umtopfen:** Frühling 2027

### Pflege-Updates
- 23.11.2026: nach Empfehlung gegossen, Menge nicht mitgeteilt. Substrat bei der Inspektion am 22.11: trocken bis 5–6 cm. Feuchte nach dem Gießen nicht gemessen, Kontrolle am 30.11.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Falls Canna: Wachstum bei 18–28 °C, Rhizomruhe kühl bei 8–12 °C ohne Frost. Solange das neue Blatt wächst, nicht unterkühlen. |
| Luftfeuchtigkeit | Etwa 40–65%, in der Ruhezeit kein entscheidender Wert. |
| Licht | So hell wie möglich. Das junge Blatt vor dem heißen Luftstrom des Heizkörpers schützen. |
| Erde / Gefäß | Bei bestätigter Canna nährstoffreiches, lockeres Substrat mit gutem Wasserabzug. Das Rhizom nicht in stehendem Wasser halten. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Plan. Die erste Kontrolle und saisonale Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | Bei aktivem Wachstum 4–8 Tage, 2-mal pro Woche prüfen |
| Sommer (Juni–August) | Bei Wärme und aktivem Wachstum 2–5 Tage, häufig prüfen |
| Herbst (September–November) | Je nach Blattwachstum 7–14 Tage, schrittweise reduzieren |
| Winter (Dezember–Februar) | Ist das Wachstum gestoppt, das Gießen einschränken. Bei neuem Blatt alle 5–7 Tage prüfen |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Alle 5–7 Tage prüfen. Bei der vermutlichen Canna mit lebendem mittlerem Blatt gießen, wenn die obere Hälfte des Ballens abgetrocknet und der untere Teil nicht nass ist. |
| Methode | In zwei langsamen Durchgängen an der Topfwand entlang gießen, nicht direkt an die Basis des jungen Blattes. Prüfen, ob tatsächlich Abzugslöcher vorhanden sind. |
| Menge / Wasser | Für einen kleinen Terrakottatopf von ~12–15 cm mit 100–150 ml beginnen, Richtwert ~150–250 ml bei freiem Abfluss. Wasser 20–23 °C. |
| Nach dem Gießen | Nach 10–20 Minuten den Untersetzer leeren. Sterben die oberirdischen Teile weiter ab und geht die Pflanze in die Ruhe, wird weniger gegossen. Nicht „sicherheitshalber“ nass halten. |

### Kontrolle nach der Pflege
Entwicklung des mittleren Blattes. Vergilbt das Blatt und verschlechtert sich zugleich die Basis, die Wurzeln prüfen, statt blind mehr zu gießen.

Nächste geplante Kontrolle laut bisherigem Kalender: 30.11.2026. Gießen nur nach Zustand.$md$),
('6023d9d5-0258-5389-bd14-66a0bf9bf431', 'RU', 'Канна (предположительно)', $md$**Идентификация:** Canna sp., определение неуверенное. Предварительная идентификация по листьям · **Осмотр:** 22.11.2026

### Что это за растение
Если это канна, она растёт из корневища и активно потребляет воду только в светлый тёплый сезон, осенью возможна пауза роста. Определение нужно подтвердить по новым листьям.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Кухонный подоконник с хорошим светом, но под ним батарея. Избегать сильного прогрева листьев. |
| Наблюдения | Предположительно канна. Оставшийся старый лист по краю желтеет/буреет, по центру растёт молодой светло-зелёный лист. |
| Грунт и дренаж | Сухо на 5–6 см. Горшок с поддоном |
| Оценка / риски | Сохранился новый центральный лист — жизнеспособность есть. Подсыхание старого листа может быть сезонным, но вид пока не подтверждён. |

### Что уже сделано
Удалён полностью отмерший лист. Почва проверена на глубину около 5–6 см.

### Что рекомендуется улучшить
Проверить, разворачивается ли центральный лист. Поливать только при подтверждённой сухости не одной поверхности, весной уточнить вид/состояние корневища.

**Пересадка:** Весна 2027

### Обновления ухода
- 23.11.2026: полито по рекомендациям, объём не сообщён. Состояние грунта на осмотре 22.11: сухо на 5–6 см. Влажность после полива не измерялась, контроль 30.11.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Если канна: рост 18–28 °C, покой корневища прохладно 8–12 °C без морозов. Пока растёт новый лист — не переохлаждать. |
| Влажность воздуха | Около 40–65%, не является ключевым параметром при покое. |
| Освещение | Максимально светло, молодой лист беречь от горячего потока радиатора. |
| Грунт / ёмкость | При подтверждении канны — питательный рыхлый субстрат, хороший сток, корневище не держать в застойной воде. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | При активном росте 4–8 дней, проверять 2 раза в неделю |
| Лето (июнь–август) | При тепле и активном росте 2–5 дней, проверять часто |
| Осень (сентябрь–ноябрь) | По темпу листьев 7–14 дней, постепенное снижение |
| Зима (декабрь–февраль) | Если рост остановился — ограничить полив, при новом листе проверять каждые 5–7 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Проверять раз в 5–7 дней. Для предположительной канны с живым центральным листом — полить, когда верхняя половина кома просохла, а низ не сырой. |
| Способ | Полить вдоль стенок горшка двумя медленными проходами, не прямо в основание молодого листа. Проверить наличие реальных дренажных отверстий. |
| Количество / вода | Для небольшого терракотового горшка ~12–15 см начать со 100–150 мл, ориентир ~150–250 мл при свободном стоке. Вода 20–23 °C. |
| После полива | Через 10–20 минут слить поддон. При дальнейшем отмирании надземной части и переходе в покой режим сокращают, не держать мокрым «на всякий случай». |

### Контроль после ухода
Развитие центрального листа. Если лист желтеет вместе с ухудшением основания, проверить корни, а не увеличивать полив вслепую.

Ближайшая плановая проверка по прежнему календарю: 30.11.2026. Полив только по состоянию.$md$),
('a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', 'EN', 'Unidentified plant, living base', $md$**Identification:** Taxon not determined. Not even the genus is known · **Inspection:** 22.11.2026

### What this plant is
A heavily cut-back old shrub: the dense green base suggests living tissue, but the remains do not reveal the genus, the seasonal rhythm or the fertiliser needs.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Kitchen windowsill. It needs moderate light and a temperature without sharp fluctuations. |
| Observations | The species has NOT been identified. On top, almost entirely dry stem remains. After the dry material was removed, a dense green base and small light-green parts were found. |
| Soil and drainage | Moist at a depth of 6–7 cm. Inner pot |
| Assessment / risks | The base is firm and green in places, but the soil is moist at 6–7 cm — a risk of renewed rot if it is watered too early. |

### Already done
The white coating on the surface was removed and most of the dry stems were cut away. The base feels firm to the touch, at a depth of 6–7 cm it is still moist.

### Recommended improvements
Keep it unwatered for now until the deeper soil has clearly dried. Photograph the shoots in 10–14 days. If the green growth increases, identify the plant again.

**Repotting:** Not needed for now

### Care updates
- 01.12.2026: watering confirmed, volume of water not stated, soil condition at watering not specified. Next check on 05.12.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | Provisionally 17–22 °C for now. Avoid cold drafts and heat from the radiator. Review once the plant is identified. |
| Air humidity | Moderate room humidity of 40–60% for now, there is no exact guide for the species. |
| Light | A bright spot without scorching sun while there is no full foliage. |
| Soil / container | For now keep the existing soil and the free-draining pot. Choose a new mix only after the species is identified. |

### Watering frequency by season
*The number of days is a typical guide between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | No set interval, check the soil every 5–7 days |
| Summer (June–August) | No set interval, check every 3–5 days |
| Autumn (September–November) | No set interval, check every 5–7 days |
| Winter (December–February) | No set interval, check every 7–10 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | There was moisture at a depth of 6–7 cm — do not water for now. Repeat the depth check in 4–6 days. The species has NOT been identified, its exact needs are unknown. |
| Method | Once drying has been confirmed and the inner pot has been checked for drainage holes, water carefully in small portions around the edge, not into the cut bases. |
| Amount / water | First trial amount ~60–120 ml, if needed increase only until the first drops drain out. Water 20–23 °C. This is a cautious temporary scheme, not a norm for the species. |
| After watering | Pour the water out of the cachepot after 10–20 minutes. If the white coating returns and the root ball is moist, do not add more water. First assess rot, roots and identification. |

### Check after care
Check whether the new small leaves are shoots of the plant itself and whether rot is developing. Determine the species once recognisable leaves appear.

Next planned check according to the previous calendar: 28.11.2026. Water only according to condition.$md$),
('a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', 'DE', 'Zimmerpflanze, noch nicht bestimmt (lebende Basis)', $md$**Bestimmung:** Taxon nicht bestimmt. Nicht einmal die Gattung ist bekannt · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Ein stark zurückgeschnittener alter Strauch: Die dichte grüne Basis deutet auf lebendes Gewebe hin, aber anhand der Reste lassen sich weder Gattung noch jahreszeitlicher Rhythmus oder Düngebedarf bestimmen.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Küchenfensterbank. Die Pflanze braucht mäßiges Licht und eine Temperatur ohne starke Schwankungen. |
| Beobachtungen | Die Art ist NICHT bestimmt. Oben fast vollständig trockene Stängelreste. Nach dem Entfernen des Trockenen kamen eine dichte grüne Basis und kleine hellgrüne Teile zum Vorschein. |
| Erde und Drainage | In 6–7 cm Tiefe feucht. Innentopf |
| Bewertung / Risiken | Die Basis ist fest und stellenweise grün, aber in 6–7 cm ist die Erde feucht — Gefahr erneuter Fäulnis bei zu frühem Gießen. |

### Bereits erledigt
Der weiße Belag auf der Oberfläche wurde entfernt, der Großteil der trockenen Stängel ebenfalls. Beim Abtasten ist die Basis fest, in 6–7 cm Tiefe noch feucht.

### Empfohlene Verbesserungen
Vorerst nicht gießen, bis die tieferen Schichten merklich abgetrocknet sind. In 10–14 Tagen die Triebe fotografieren. Nimmt die grüne Masse zu, die Pflanze neu bestimmen.

**Umtopfen:** Vorerst nicht nötig

### Pflege-Updates
- 01.12.2026: Gießen bestätigt, Wassermenge nicht angegeben, Zustand des Substrats beim Gießen nicht näher beschrieben. Nächste Kontrolle am 05.12.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Vorläufig 17–22 °C. Kalte Zugluft und Hitze vom Heizkörper vermeiden. Nach der Bestimmung überprüfen. |
| Luftfeuchtigkeit | Vorerst mäßige Raumluftfeuchte von 40–60%, ein genauer artspezifischer Richtwert fehlt. |
| Licht | Heller Standort ohne pralle Sonne, solange kein vollständiges Laub vorhanden ist. |
| Erde / Gefäß | Vorerst die vorhandene Erde und den durchlässigen Topf beibehalten. Eine neue Mischung erst nach der Bestimmung der Art wählen. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Plan. Die erste Kontrolle und saisonale Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | Kein Intervall festlegen, die Erde alle 5–7 Tage prüfen |
| Sommer (Juni–August) | Kein Intervall festlegen, alle 3–5 Tage prüfen |
| Herbst (September–November) | Kein Intervall festlegen, alle 5–7 Tage prüfen |
| Winter (Dezember–Februar) | Kein Intervall festlegen, alle 7–10 Tage prüfen |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | In 6–7 cm Tiefe war Feuchtigkeit — vorerst nicht gießen. Nach 4–6 Tagen die Tiefe erneut prüfen. Die Art ist NICHT bestimmt, der genaue Bedarf ist unbekannt. |
| Methode | Nach bestätigtem Abtrocknen und der Prüfung, ob der Innentopf Abzugslöcher hat, vorsichtig in kleinen Portionen am Rand gießen, nicht in die abgeschnittenen Basen. |
| Menge / Wasser | Erster Probewert ~60–120 ml, bei Bedarf nur bis zu den ersten abfließenden Tropfen steigern. Wasser 20–23 °C. Das ist ein vorsichtiges vorläufiges Schema, keine Artnorm. |
| Nach dem Gießen | Das Wasser nach 10–20 Minuten aus dem Übertopf gießen. Bei erneutem weißem Belag und feuchtem Ballen nicht nachgießen, zuerst Fäulnis, Wurzeln und Bestimmung beurteilen. |

### Kontrolle nach der Pflege
Prüfen, ob die neuen Blättchen Triebe der Pflanze selbst sind und ob sich Fäulnis entwickelt. Die Art bestimmen, sobald erkennbare Blätter erscheinen.

Nächste geplante Kontrolle laut bisherigem Kalender: 28.11.2026. Gießen nur nach Zustand.$md$),
('a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', 'RU', 'Неустановленное растение, живое основание', $md$**Идентификация:** Таксон не определён. Неизвестно даже родовое название · **Осмотр:** 22.11.2026

### Что это за растение
Сильно обрезанный старый куст: плотное зелёное основание показывает возможную живую ткань, но по остаткам нельзя определить род, сезонные ритмы или потребность в удобрениях.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Кухонный подоконник. Нужны умеренный свет и температура без резких колебаний. |
| Наблюдения | Вид НЕ установлен. Сверху почти полностью сухие остатки стеблей. После удаления сухого обнаружены плотное зелёное основание и маленькие светло-зелёные элементы. |
| Грунт и дренаж | На глубине 6–7 см влажно. Внутренний горшок |
| Оценка / риски | Основание плотное и местами зелёное, но на 6–7 см грунт влажный — риск повторного загнивания при преждевременном поливе. |

### Что уже сделано
Снят белый поверхностный налёт, большая часть сухих стеблей удалена. При прощупывании основание плотное, на глубине 6–7 см ещё влажно.

### Что рекомендуется улучшить
Сохранить пока без полива до заметного просыхания глубины. Снять фото ростков через 10–14 дней, при увеличении зелёной массы идентифицировать растение заново.

**Пересадка:** Пока не требуется

### Обновления ухода
- 01.12.2026: полив подтверждён, объём воды не указан, состояние грунта при поливе не уточнено. Следующая проверка 05.12.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Пока предварительно 17–22 °C, избегать холодных сквозняков и нагрева батареи. После определения пересмотреть. |
| Влажность воздуха | Пока умеренная комнатная 40–60%, точного видового ориентира нет. |
| Освещение | Светлое место без палящего солнца, пока нет полноценной листвы. |
| Грунт / ёмкость | Пока оставить существующую почву и дренируемый горшок, новую смесь подобрать только после определения вида. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | Не назначать интервал, проверять грунт каждые 5–7 дней |
| Лето (июнь–август) | Не назначать интервал, проверять каждые 3–5 дней |
| Осень (сентябрь–ноябрь) | Не назначать интервал, проверять каждые 5–7 дней |
| Зима (декабрь–февраль) | Не назначать интервал, проверять каждые 7–10 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | На глубине 6–7 см была влага — пока не поливать. Через 4–6 дней повторить проверку глубины. Вид растения НЕ установлен, точная потребность неизвестна. |
| Способ | После подтверждённого просыхания и проверки, что внутренний горшок имеет отверстия, осторожно полить маленькими порциями по краю, не в срезанные основания. |
| Количество / вода | Первый пробный ориентир ~60–120 мл, при необходимости увеличить только до первых капель стока. Вода 20–23 °C. Это осторожная временная схема, не норма вида. |
| После полива | Воду из кашпо слить через 10–20 минут. При повторном белом налёте и влажном коме — не доливать, сначала оценить гниль, корни и идентификацию. |

### Контроль после ухода
Проверить, являются ли новые листики побегами самого растения, и не развивается ли гниль. Вид уточнить после появления узнаваемых листьев.

Ближайшая плановая проверка по прежнему календарю: 28.11.2026. Полив только по состоянию.$md$),
('fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', 'EN', 'Peace lily', $md$**Identification:** Spathiphyllum sp. (probably the S. wallisii group). Genus likely, species/cultivar unknown · **Inspection:** 22.11.2026

### What this plant is
A tropical aroid with large, moisture-loving leaves. It likes a slightly moist but never waterlogged root ball and high air humidity.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Small table in the kitchen, closer to the window. Do not dry it out with harsh heat from the radiator, moderate natural drying is better. |
| Observations | The peace lily previously had dry old stems, but fresh green growth is now coming up. The soil is too wet: the saucer was full of water. |
| Soil and drainage | Very wet, water was standing in the saucer. Drainage present, saucer emptied |
| Assessment / risks | There was a lot of water in the saucer, the soil is wet. The new green leaves show that the plant is viable, but the roots may have been damaged. |

### Already done
The water was poured out of the saucer completely, the old dry shoots were cut off and the pot was left to drain. This is an important action that has already been carried out.

### Recommended improvements
After draining, let the soil dry at least 2–4 cm down while monitoring the weight of the pot. If the leaves wilt or the base softens while the soil is wet, inspect the roots — do not wait for spring.

**Repotting:** Only if problems arise, otherwise in spring

### Care updates
- 17.11.2026: last actual watering (according to the photo and observation sheet).
- 01.12.2026: moisture check — the substrate was still moist, watering skipped. Recheck in a few days, not on a fixed schedule — next check on 04.12.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | Optimum 19–27 °C, in winter not below 17–18 °C. |
| Air humidity | 50–70%. With higher air humidity, do not keep the soil constantly wet. |
| Light | Diffused light, medium to good brightness. Avoid heat from the radiator. |
| Soil / container | A loose, moisture-retentive soil with perlite, free drainage is essential. |

### Watering frequency by season
*The number of days is a typical guide between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 5–9 days, check every 2–3 days |
| Summer (June–August) | 3–7 days, check every 1–3 days |
| Autumn (September–November) | 6–12 days, check every 3–4 days |
| Winter (December–February) | 8–16 days, check every 4–6 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | Since standing water was found, watering is COMPLETELY suspended. Check every 3–4 days. Wait until the top 2–3 cm have dried and the waterlogging lower down has gone. |
| Method | Only after drying — pour slowly and evenly over the surface, taking the pot out of the saucer. Do not try to dry waterlogged soil next to a hot radiator. |
| Amount / water | For a medium pot of ~18–20 cm, start with 180–250 ml and, if needed, increase to ~250–400 ml until a little water drains out. Water 20–24 °C. |
| After watering | Draining after 10–20 minutes is mandatory. If the leaves wilt or a smell appears while the soil is still wet, check the root system before the next watering. |

### Check after care
Check whether the moisture at a depth of 3–4 cm is decreasing and whether the plant goes limp while the soil is wet. Do not water until it has dried.

Next planned check according to the previous calendar: 26.11.2026. Water only according to condition.$md$),
('fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', 'DE', 'Einblatt / Friedenslilie', $md$**Bestimmung:** Spathiphyllum sp. (wahrscheinlich S.-wallisii-Gruppe). Gattung wahrscheinlich, Art/Sorte unbekannt · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Ein tropisches Aronstabgewächs mit großen, feuchtigkeitsliebenden Blättern. Es mag einen leicht feuchten, aber niemals vernässten Ballen und hohe Luftfeuchtigkeit.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Kleiner Tisch in der Küche, näher am Fenster. Nicht durch starke Heizungswärme austrocknen, besser ein mäßiges natürliches Abtrocknen ermöglichen. |
| Beobachtungen | Das Einblatt hatte früher trockene alte Stiele, jetzt wächst aber frischer grüner Austrieb. Die Erde ist zu nass: Der Untersetzer war voller Wasser. |
| Erde und Drainage | Sehr feucht, im Untersetzer stand Wasser. Abzug vorhanden, Untersetzer geleert |
| Bewertung / Risiken | Im Untersetzer war sehr viel Wasser, die Erde ist nass. Die neuen grünen Blätter zeigen, dass die Pflanze lebensfähig ist, aber die Wurzeln könnten gelitten haben. |

### Bereits erledigt
Das Wasser aus dem Untersetzer wurde vollständig abgegossen, die alten trockenen Triebe abgeschnitten und der Topf zum Abtropfen stehen gelassen. Das ist eine wichtige, bereits erledigte Maßnahme.

### Empfohlene Verbesserungen
Nach dem Abgießen die Erde mindestens 2–4 cm tief abtrocknen lassen und dabei das Topfgewicht kontrollieren. Welken bei nasser Erde die Blätter oder wird die Basis weich, die Wurzeln untersuchen und nicht bis zum Frühling warten.

**Umtopfen:** Nur bei Problemen, sonst im Frühling

### Pflege-Updates
- 17.11.2026: letztes tatsächliches Gießen (laut Blatt „Fotos und Beobachtungen“).
- 01.12.2026: Feuchtekontrolle — Substrat noch feucht, Gießen ausgelassen. Erneute Kontrolle in einigen Tagen, nicht nach festem Plan — nächste Kontrolle am 04.12.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Optimal 19–27 °C, im Winter nicht unter 17–18 °C. |
| Luftfeuchtigkeit | 50–70%. Bei höherer Luftfeuchtigkeit die Erde nicht dauerhaft nass halten. |
| Licht | Diffuses Licht, mittlere bis gute Helligkeit. Heizungswärme vermeiden. |
| Erde / Gefäß | Lockere, wasserspeichernde Erde mit Perlite, freier Wasserabzug ist Pflicht. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Plan. Die erste Kontrolle und saisonale Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 5–9 Tage, alle 2–3 Tage prüfen |
| Sommer (Juni–August) | 3–7 Tage, alle 1–3 Tage prüfen |
| Herbst (September–November) | 6–12 Tage, alle 3–4 Tage prüfen |
| Winter (Dezember–Februar) | 8–16 Tage, alle 4–6 Tage prüfen |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Seit stehendes Wasser gefunden wurde, ist das Gießen VOLLSTÄNDIG ausgesetzt. Alle 3–4 Tage prüfen. Abwarten, bis die oberen 2–3 cm abgetrocknet sind und die Staunässe weiter unten verschwunden ist. |
| Methode | Erst nach dem Abtrocknen langsam und gleichmäßig über die Oberfläche gießen, dazu den Topf aus dem Untersetzer nehmen. Nicht versuchen, vernässte Erde an der heißen Heizung zu trocknen. |
| Menge / Wasser | Für einen mittleren Topf von ~18–20 cm mit 180–250 ml beginnen und bei Bedarf auf ~250–400 ml steigern, bis wenig Wasser abläuft. Wasser 20–24 °C. |
| Nach dem Gießen | Nach 10–20 Minuten unbedingt abgießen. Welken die Blätter bei noch nasser Erde oder entsteht ein Geruch, vor dem nächsten Gießen das Wurzelsystem prüfen. |

### Kontrolle nach der Pflege
Prüfen, ob die Feuchte in 3–4 cm Tiefe abnimmt und ob die Pflanze bei nasser Erde schlaff wird. Bis zum Abtrocknen nicht gießen.

Nächste geplante Kontrolle laut bisherigem Kalender: 26.11.2026. Gießen nur nach Zustand.$md$),
('fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', 'RU', 'Спатифиллум', $md$**Идентификация:** Spathiphyllum sp. (вероятно, группа S. wallisii). Род вероятен, вид/сорт неизвестен · **Осмотр:** 22.11.2026

### Что это за растение
Тропическое ароидное с крупными влаголюбивыми листьями. Любит слегка влажный, но никогда заболоченный ком и высокую влажность воздуха.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Малый стол на кухне, ближе к окну. Не сушить резким нагревом батареи, лучше обеспечить умеренное естественное просыхание. |
| Наблюдения | Спатифиллум ранее имел сухие старые стебли, но сейчас растёт свежая зелёная поросль. Почва слишком мокрая: поддон был заполнен водой. |
| Грунт и дренаж | Очень влажно, вода стояла в поддоне. Есть, поддон осушен |
| Оценка / риски | Очень много воды было в поддоне, земля мокрая. Новые зелёные листья свидетельствуют, что растение жизнеспособно, но корни могли пострадать. |

### Что уже сделано
Воду из поддона полностью слить, старые сухие побеги срезаны, горшок оставлен стекать. Это важное уже выполненное действие.

### Что рекомендуется улучшить
После осушения дать грунту просохнуть хотя бы на 2–4 см, контролируя массу горшка. Если при мокрой почве листья вянут/основание размягчается — осмотреть корни, не ждать весны.

**Пересадка:** Только при проблемах, иначе весной

### Обновления ухода
- 17.11.2026: фактический последний полив (по листу «Фото и наблюдения»).
- 01.12.2026: контроль влажности — субстрат ещё влажный, полив пропущен. Повторная проверка — через несколько дней, не по фиксированному графику, перепроверить 04.12.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Оптимально 19–27 °C, зимой не ниже 17–18 °C. |
| Влажность воздуха | 50–70%, при повышенной влажности воздуха не делать грунт постоянно мокрым. |
| Освещение | Рассеянный свет, от средней до хорошей освещённости, избегать жара радиатора. |
| Грунт / ёмкость | Рыхлый влагоёмкий грунт с перлитом, обязательный свободный сток. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 5–9 дней, проверять каждые 2–3 дня |
| Лето (июнь–август) | 3–7 дней, проверять каждые 1–3 дня |
| Осень (сентябрь–ноябрь) | 6–12 дней, проверять каждые 3–4 дня |
| Зима (декабрь–февраль) | 8–16 дней, проверять каждые 4–6 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | После обнаружения стоячей воды полив ПОЛНОСТЬЮ отложен. Проверять каждые 3–4 дня, ждать подсыхания 2–3 см сверху и исчезновения переувлажнения ниже. |
| Способ | Только после просыхания — лить по поверхности медленно и равномерно, вынимая горшок из поддона. Не пытаться сушить заболоченную землю у горячей батареи. |
| Количество / вода | Для среднего горшка ~18–20 см начать с 180–250 мл и при необходимости довести до ~250–400 мл до малого стока. Вода 20–24 °C. |
| После полива | Слив через 10–20 минут обязателен. Если при всё ещё мокрой земле листья вянут или появляется запах — проверить корневую систему до нового полива. |

### Контроль после ухода
Проверять, уменьшается ли влажность на глубине 3–4 см, нет ли вялости при мокром грунте, не поливать до просыхания.

Ближайшая плановая проверка по прежнему календарю: 26.11.2026. Полив только по состоянию.$md$),
('45052e60-568b-5b0e-9a4c-7f94c515d355', 'EN', 'Weeping fig', $md$**Identification:** High confidence based on the leaves and the growth form · **Inspection:** 22.11.2026

### What this plant is
A small-leaved tropical fig, sensitive to changes of location, drafts and uneven watering. Leaf drop is often a stress reaction.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | A bright, permanent spot, free of drafts and without frequent moves. |
| Observations | A small weeping fig with green leaves, some of them hanging down slightly. The soil is dry on top, the stick hits dense roots. |
| Soil and drainage | Dry on top, dense roots. Drainage present |
| Assessment / risks | The crown stays green, the surface is dry and the roots are dense. The problem is more likely the cramped pot and how fast it dries out than a proven disease. |

### Already done
The saucer was checked — no standing water. The plant was moved closer to the centre of the small table for better light.

### Recommended improvements
Check the lower part of the pot by its weight or through the drainage holes. Do not try to force the stick through the roots. In spring, assess potting on into a larger pot, and avoid frequent changes of location.

**Repotting:** Assess in spring 2027

### Care updates
- 23.11.2026: watered as recommended, volume not reported. Soil at the 22.11 inspection: dry on top, dense roots. Moisture after watering was not measured, check on 30.11.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 18–26 °C, in winter preferably 16–22 °C. |
| Air humidity | 40–60%, preferably higher when the heating is running hard. |
| Light | A permanent bright spot without abrupt moves. Short winter sun is acceptable. |
| Soil / container | A light, airy soil for foliage plants, with perlite. |

### Watering frequency by season
*The number of days is a typical guide between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 7–12 days, check every 4–5 days |
| Summer (June–August) | 5–10 days, check twice a week |
| Autumn (September–November) | 9–16 days, check every 5–6 days |
| Winter (December–February) | 12–22 days, check every 6–8 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | Every 4–5 days, check the weight of the pot and the moisture, not only on top. If the top 3–4 cm are dry and the lower part is only slightly moist, it can be watered. |
| Method | Water slowly in a circle in 2 passes. With a dense root ball it is easier to take the pot out of the saucer and watch how the water actually drains. |
| Amount / water | For a pot of ~14–16 cm, start with 150–200 ml, as a guide ~200–350 ml in total until a little water drains out. Water 20–24 °C. |
| After watering | Empty the saucer after 15 minutes. If the top dries out right after watering, check whether the roots are cramped. Do not water more often automatically. |

### Check after care
Leaf drop, turgor, condition of the new shoot tips, how full of roots the pot is.

Next planned check according to the previous calendar: 30.11.2026. Water only according to condition.$md$),
('45052e60-568b-5b0e-9a4c-7f94c515d355', 'DE', 'Birkenfeige', $md$**Bestimmung:** Hohe Sicherheit anhand von Blättern und Wuchsform · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Eine kleinblättrige tropische Feige, empfindlich gegenüber Standortwechseln, Zugluft und ungleichmäßigem Gießen. Blattfall ist oft eine Stressreaktion.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Heller, fester Standort, ohne Zugluft und ohne häufiges Umstellen. |
| Beobachtungen | Eine kleine Birkenfeige mit grünen Blättern, einige hängen etwas herab. Die Erde ist oben trocken, das Stäbchen stößt auf dichte Wurzeln. |
| Erde und Drainage | Oben trocken, dichte Wurzeln. Abzug vorhanden |
| Bewertung / Risiken | Die Krone bleibt grün, die Oberfläche ist trocken und die Wurzeln sind dicht. Das Problem liegt eher in der Enge und der Abtrocknungsgeschwindigkeit als in einer nachgewiesenen Krankheit. |

### Bereits erledigt
Der Untersetzer wurde geprüft — kein stehendes Wasser. Die Pflanze wurde für besseres Licht näher zur Mitte des kleinen Tisches gestellt.

### Empfohlene Verbesserungen
Den unteren Teil des Topfes über das Gewicht oder durch die Abzugslöcher prüfen. Nicht versuchen, das Stäbchen mit Gewalt durch die Wurzeln zu drücken. Im Frühling ein Umtopfen mit Ballen in einen größeren Topf prüfen und häufige Standortwechsel vermeiden.

**Umtopfen:** Im Frühling 2027 beurteilen

### Pflege-Updates
- 23.11.2026: nach Empfehlung gegossen, Menge nicht mitgeteilt. Substrat bei der Inspektion am 22.11: oben trocken, dichte Wurzeln. Feuchte nach dem Gießen nicht gemessen, Kontrolle am 30.11.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | 18–26 °C, im Winter bevorzugt 16–22 °C. |
| Luftfeuchtigkeit | 40–60%, bei starker Heizung möglichst höher. |
| Licht | Fester heller Standort ohne abrupte Umstellungen. Kurze Wintersonne ist in Ordnung. |
| Erde / Gefäß | Leichte, luftdurchlässige Erde für Blattschmuckpflanzen, mit Perlite. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Plan. Die erste Kontrolle und saisonale Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 7–12 Tage, alle 4–5 Tage prüfen |
| Sommer (Juni–August) | 5–10 Tage, 2-mal pro Woche prüfen |
| Herbst (September–November) | 9–16 Tage, alle 5–6 Tage prüfen |
| Winter (Dezember–Februar) | 12–22 Tage, alle 6–8 Tage prüfen |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Alle 4–5 Tage das Topfgewicht und die Feuchte nicht nur oben prüfen. Sind die oberen 3–4 cm trocken und ist der untere Teil nur leicht feucht, kann gegossen werden. |
| Methode | Langsam im Kreis in 2 Durchgängen gießen. Bei dichtem Wurzelballen den Topf besser aus dem Untersetzer nehmen und den tatsächlichen Abfluss beobachten. |
| Menge / Wasser | Für einen Topf von ~14–16 cm mit 150–200 ml beginnen, Richtwert insgesamt ~200–350 ml, bis wenig Wasser abläuft. Wasser 20–24 °C. |
| Nach dem Gießen | Nach 15 Minuten den Untersetzer leeren. Trocknet die Oberfläche gleich nach dem Gießen ab, die Enge der Wurzeln prüfen und nicht automatisch öfter gießen. |

### Kontrolle nach der Pflege
Blattfall, Turgor, Zustand der neuen Triebspitzen, Durchwurzelung des Topfes.

Nächste geplante Kontrolle laut bisherigem Kalender: 30.11.2026. Gießen nur nach Zustand.$md$),
('45052e60-568b-5b0e-9a4c-7f94c515d355', 'RU', 'Фикус Бенджамина', $md$**Идентификация:** Высокая уверенность по листьям и форме · **Осмотр:** 22.11.2026

### Что это за растение
Мелколистный тропический фикус, чувствительный к переменам места, сквознякам и неравномерному поливу. Листопад нередко стрессовый.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Светлое постоянное место, без сквозняка и без частых переносов. |
| Наблюдения | Небольшой фикус Бенджамина с зелёными листьями, часть немного свисает. Земля сухая сверху, палочка упирается в плотные корни. |
| Грунт и дренаж | Сверху сухо, плотные корни. Есть |
| Оценка / риски | Крона остаётся зелёной, поверхностная сухость и плотные корни. Проблема скорее в тесноте/скорости высыхания, а не доказанной болезни. |

### Что уже сделано
Проверен поддон — стоячей воды нет. Перемещён ближе к центру маленького стола для лучшего света.

### Что рекомендуется улучшить
Проверить нижнюю часть горшка по весу/через отверстия, не пытаться силой протолкнуть палочку сквозь корни. Весной оценить перевалку, избегать частой смены места.

**Пересадка:** Оценить весной 2027

### Обновления ухода
- 23.11.2026: полито по рекомендациям, объём не сообщён. Состояние грунта на осмотре 22.11: сверху сухо, плотные корни. Влажность после полива не измерялась, контроль 30.11.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | 18–26 °C, зимой предпочтительно 16–22 °C. |
| Влажность воздуха | 40–60%, желательно выше при сильном отоплении. |
| Освещение | Постоянное светлое место без резких перестановок, короткое зимнее солнце допустимо. |
| Грунт / ёмкость | Лёгкий воздухопроницаемый грунт для декоративно-лиственных, с перлитом. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 7–12 дней, проверять каждые 4–5 дней |
| Лето (июнь–август) | 5–10 дней, проверять 2 раза в неделю |
| Осень (сентябрь–ноябрь) | 9–16 дней, проверять каждые 5–6 дней |
| Зима (декабрь–февраль) | 12–22 дня, проверять каждые 6–8 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Раз в 4–5 дней проверять вес горшка и влажность не только сверху. Если верхние 3–4 см сухие, а нижняя часть лишь слегка влажная, можно полить. |
| Способ | Полить по кругу медленно в 2 прохода. При плотном клубке корней удобнее вынуть горшок из поддона и наблюдать реальный сток. |
| Количество / вода | Для горшка ~14–16 см начать со 150–200 мл, ориентир суммарно ~200–350 мл до малого стока. Вода 20–24 °C. |
| После полива | Через 15 минут слить поддон. При высыхании сверху сразу после полива проверить корневую тесноту, не учащать полив автоматически. |

### Контроль после ухода
Листопад, тургор, состояние новых верхушек, заполненность горшка корнями.

Ближайшая плановая проверка по прежнему календарю: 30.11.2026. Полив только по состоянию.$md$),
('8f840e95-45b5-5713-b306-e900ae01113e', 'EN', 'Red-stemmed philodendron', $md$**Identification:** Group probable, exact species/cultivar not confirmed (hybrid possible) · **Inspection:** 22.11.2026

### What this plant is
A climbing aroid philodendron with reddish petioles. Young leaves and the red cataphylls are often more intensely coloured than mature ones.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Bright diffuse light, warm without direct heat from a radiator. |
| Observations | Red-stemmed philodendron with isolated yellow/brown leaf damage. The soil is dry at a depth of 5–6 cm. |
| Soil and drainage | Dry down to 5–6 cm. Drainage: present. |
| Assessment / risks | Brown dry patches can have several causes: chilling, drying out, old damage or uneven watering. The soil was checked and found dry down to 5–6 cm. |

### Already done
On the small kitchen table it was swapped with another plant so that the leaves are less exposed to the warm air flow from the radiator.

### Recommended improvements
Keep the light and the distance from the radiator, and check the lower third of the root ball before watering. Remove only leaf blades that are completely dead.

**Repotting:** Depending on condition, in spring

### Care updates
- 23.11.2026: Watered as recommended, volume not reported. Soil condition at the 22.11.2026 inspection: dry down to 5–6 cm. Moisture after watering was not measured, check on 27.11.2026.
- 01.12.2026: Watering confirmed, water volume not given. Soil condition at the time of watering not specified. Next check 05.12.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 19–27 °C, in winter preferably 18–23 °C. |
| Air humidity | 45–70%. Misting is not necessary if the air is moderately humid. |
| Light | Bright diffuse light. Direct heat from a radiator dries the leaf edges. |
| Soil / container | Aroid mix with bark/perlite, drainage holes. |

### Watering frequency by season
*The number of days is a typical guide to the interval between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 7–12 days, check every 4–5 days |
| Summer (June–August) | 5–9 days, check every 3–4 days |
| Autumn (September–November) | 9–16 days, check every 5–6 days |
| Winter (December–February) | 12–22 days, check every 6–8 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | The moisture stick was dry at 5–6 cm, also check the lower third. Water once most of the root ball has noticeably dried out, without waiting for the plant to wilt completely. |
| Method | Take the pot out of the saucer and slowly water the soil in a circle, possibly in 2 rounds with a 2–3 minute pause. Do not pour water onto the leaf stalks or the growing point. |
| Amount / water | For a ~17–20 cm pot, start with 200–300 ml as a guide and, if needed, increase to ~300–500 ml until water drains out. Water at 20–24 °C. |
| After watering | Let it drain for 15–20 minutes and pour away the excess. Brown areas on the leaves will not recover by themselves, so judge whether the care regime is right by the new growth. |

### Check after care
New leaves and whether the dry patches are spreading. If the plant deteriorates sharply, check the root ball.

Next planned check according to the previous calendar: 27.11.2026. Water only according to condition.$md$),
('8f840e95-45b5-5713-b306-e900ae01113e', 'DE', 'Rotstieliger Baumfreund', $md$**Bestimmung:** Gruppe wahrscheinlich, genaue Art/Sorte nicht bestätigt (Hybride möglich) · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Ein kletternder Philodendron aus der Familie der Aronstabgewächse mit rötlichen Blattstielen. Junge Blätter und die roten Niederblätter (Kataphylle) sind oft intensiver gefärbt als ausgewachsene.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Helles, diffuses Licht, warm ohne direkte Heizkörperwärme. |
| Beobachtungen | Rotstieliger Philodendron mit einzelnen gelben/braunen Blattschäden. In 5–6 cm Tiefe ist die Erde trocken. |
| Erde und Drainage | Trocken bis 5–6 cm. Drainage: vorhanden. |
| Bewertung / Risiken | Braune trockene Flecken können mehrere Ursachen haben: Unterkühlung, Austrocknung, alte Schäden oder ungleichmäßiges Gießen. Die Erde wurde geprüft und war bis 5–6 cm trocken. |

### Bereits erledigt
Auf dem kleinen Küchentisch wurde er mit einer anderen Pflanze getauscht, damit die Blätter weniger dem warmen Luftstrom des Heizkörpers ausgesetzt sind.

### Empfohlene Verbesserungen
Licht und Abstand zum Heizkörper beibehalten, vor dem Gießen das untere Drittel des Wurzelballens prüfen. Nur vollständig abgestorbene Blattspreiten entfernen.

**Umtopfen:** Je nach Zustand im Frühjahr

### Pflege-Updates
- 23.11.2026: Nach Empfehlung gegossen, Menge nicht mitgeteilt. Zustand der Erde bei der Inspektion am 22.11.2026: trocken bis 5–6 cm. Feuchtigkeit nach dem Gießen nicht gemessen, Kontrolle am 27.11.2026.
- 01.12.2026: Gießen bestätigt, Wassermenge nicht angegeben. Zustand der Erde beim Gießen nicht näher beschrieben. Nächste Kontrolle 05.12.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | 19–27 °C, im Winter möglichst 18–23 °C. |
| Luftfeuchtigkeit | 45–70%. Besprühen ist nicht nötig, wenn die Luft mäßig feucht ist. |
| Licht | Hell und diffus. Direkte Heizkörperwärme trocknet die Blattränder aus. |
| Erde / Gefäß | Aroiden-Mischung mit Rinde/Perlite, Abzugslöcher. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert für den Abstand zwischen den Wassergaben bei gesundem Zustand, kein verbindlicher Plan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 7–12 Tage, alle 4–5 Tage prüfen |
| Sommer (Juni–August) | 5–9 Tage, alle 3–4 Tage prüfen |
| Herbst (September–November) | 9–16 Tage, alle 5–6 Tage prüfen |
| Winter (Dezember–Februar) | 12–22 Tage, alle 6–8 Tage prüfen |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Der Feuchtigkeitsstab war bis 5–6 cm trocken, zusätzlich das untere Drittel prüfen. Gießen, wenn der größte Teil des Wurzelballens merklich abgetrocknet ist, ohne auf vollständiges Welken zu warten. |
| Methode | Aus dem Untersetzer nehmen und die Erde langsam im Kreis durchgießen, gern in 2 Durchgängen mit 2–3 Minuten Pause. Blattstiele und Vegetationspunkt nicht begießen. |
| Menge / Wasser | Für einen Topf von ~17–20 cm als Richtwert mit 200–300 ml beginnen, bei Bedarf auf ~300–500 ml steigern, bis Wasser abläuft. Wasser 20–24 °C. |
| Nach dem Gießen | 15–20 Minuten abtropfen lassen, Reste weggießen. Braune Stellen auf den Blättern erholen sich nicht von selbst, ob die Pflege stimmt, zeigt der Neuaustrieb. |

### Kontrolle nach der Pflege
Neue Blätter und ob die trockenen Flecken größer werden. Bei starker Verschlechterung den Wurzelballen prüfen.

Nächste planmäßige Kontrolle laut bisherigem Kalender: 27.11.2026. Gießen nur nach Zustand.$md$),
('8f840e95-45b5-5713-b306-e900ae01113e', 'RU', 'Филодендрон красночерешковый', $md$**Идентификация:** Группа вероятна, точный вид/сорт не подтверждён (возможен гибрид) · **Осмотр:** 22.11.2026

### Что это за растение
Лазающий ароидный филодендрон с красноватыми черешками. Молодые листья и красные катафиллы часто окрашены интенсивнее зрелых.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Рассеянный яркий свет, тепло без прямого радиаторного нагрева. |
| Наблюдения | Красночерешковый филодендрон с отдельными жёлтыми/коричневыми повреждениями листьев. На глубине 5–6 см грунт сухой. |
| Грунт и дренаж | Сухо до 5–6 см. Дренаж: есть. |
| Оценка / риски | Коричневые сухие пятна могут иметь несколько причин: переохлаждение, пересушка, старые повреждения или неравномерный полив. Грунт проверен сухим до 5–6 см. |

### Что уже сделано
На кухонном малом столе поменяли местами с другим растением, чтобы меньше подвергать листья потоку батареи.

### Что рекомендуется улучшить
Сохранить свет и дистанцию от батареи, проверить нижнюю треть кома перед поливом. Удалять только полностью мёртвые листовые пластины.

**Пересадка:** По состоянию весной

### Обновления ухода
- 23.11.2026: Полито по рекомендациям, объём не сообщён. Состояние грунта на осмотре 22.11.2026: сухо до 5–6 см. Влажность после полива не измерялась, контроль 27.11.2026.
- 01.12.2026: Полив подтверждён, объём воды не указан. Состояние грунта при поливе не уточнено. Следующая проверка 05.12.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | 19–27 °C, зимой желательно 18–23 °C. |
| Влажность воздуха | 45–70%. Не обязательно опрыскивать, если воздух умеренно влажный. |
| Освещение | Яркий рассеянный. Прямой нагрев радиатором сушит края. |
| Грунт / ёмкость | Ароидная смесь с корой/перлитом, отверстия для слива. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 7–12 дней, проверять каждые 4–5 дней |
| Лето (июнь–август) | 5–9 дней, проверять каждые 3–4 дня |
| Осень (сентябрь–ноябрь) | 9–16 дней, проверять каждые 5–6 дней |
| Зима (декабрь–февраль) | 12–22 дня, проверять каждые 6–8 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Палочка была сухой на 5–6 см, проверить ещё нижнюю треть. Полить при заметном подсыхании большей части кома, не дожидаясь полного увядания. |
| Способ | Вынуть из поддона и медленно пролить грунт по кругу, можно в 2 приёма с паузой 2–3 минуты. Листовые черешки и точку роста не заливать. |
| Количество / вода | Для горшка ~17–20 см ориентир начать с 200–300 мл, при необходимости довести до ~300–500 мл до стока. Вода 20–24 °C. |
| После полива | Стечь 15–20 минут, остатки слить. Коричневые участки на листьях сами не восстановятся, корректность режима оценивают по новому росту. |

### Контроль после ухода
Новые листья и не увеличиваются ли сухие пятна, при сильном ухудшении — проверка корневого кома.

Ближайшая плановая проверка по прежнему календарю: 27.11.2026. Полив только по состоянию.$md$),
('6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', 'EN', 'Rubber plant (new)', $md$**Identification:** High confidence based on the leaves and the label · **Inspection:** 22.11.2026

### What this plant is
The rubber plant is a long-lived tropical tree with thick, glossy leaves. After purchase it may drop lower leaves because of the change in light and temperature.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Living room, bright by the window. The room is cool at night and sometimes warms up to ~18°C during the day. It is especially important to avoid a cold substrate and draughts. |
| Observations | New rubber plant from a shop (bought ~2 weeks before the inspection). Two leaves have fallen and the lowest one is turning yellow. The substrate had stayed moist and had a slight white coating. |
| Soil and drainage | Substrate still slightly moist. Drainage: present. |
| Assessment / risks | The lower leaves are yellowing and dropping ~2 weeks after purchase, and the substrate stayed moist. Acclimatisation is likely, but overwatering on a cool floor is also possible. |

### Already done
The white coating was removed. The ficus was placed on a mobile plant stand in the middle of the window, about 40–50 cm from the radiator.

### Recommended improvements
Do not water until the top third has dried out. Insulate it from the cold floor or raise it off the floor, and keep it away from draughts. Record the weekly leaf drop. If the losses increase, inspect the roots.

**Repotting:** Not urgent

### Care updates
- 22.11.2026: On the list of priority tasks from the inspection: substrate still moist and lower leaves dropping, for now observation without another watering.
- 01.12.2026: Watering confirmed, water volume not given. Next check 06.12.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | Ideally 18–26 °C, in winter 17–22 °C. A prolonged temperature of around 12–14 °C is undesirable. |
| Air humidity | About 40–60%. More humid air is beneficial but does not replace correct watering. |
| Light | Very bright, diffuse light. In the living room, 40–50 cm from the window is acceptable if there is real daylight. |
| Soil / container | Well-draining ficus mix with perlite, no saucers with standing water. |

### Watering frequency by season
*The number of days is a typical guide to the interval between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 10–16 days, check every 5–6 days |
| Summer (June–August) | 7–12 days, check twice a week |
| Autumn (September–November) | 12–20 days, check every 6–7 days |
| Winter (December–February) | 15–28 days, check every 7–10 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | After purchase the lower leaves turned yellow and the soil is still slightly moist. Watering is NOT needed until the top 4–5 cm have dried out and there is no wet layer at the bottom. Check every 4–5 days. |
| Method | When it is ready to be watered, move the pot from the wheeled stand to a place where water can drain, and pour gradually along the edge, not at the base of the trunk. |
| Amount / water | For a ~18–22 cm pot, start with 250–350 ml, as a guide ~300–550 ml until a little water drains out. Water at 20–24 °C (not cold in a cool room). |
| After watering | After 15–20 minutes pour away the excess. At 12–15 °C and with slow drying, lengthen the interval, and do not try to "save" a yellowing leaf with extra water. |

### Check after care
The number of leaves dropped per week, any new losses, and a moisture check before watering. Do not fertilise during the acclimatisation period.

Next planned check according to the previous calendar: 27.11.2026. Water only according to condition.$md$),
('6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', 'DE', 'Gummibaum (neu)', $md$**Bestimmung:** Hohe Sicherheit anhand der Blätter und des Etiketts · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Der Gummibaum ist ein langlebiger tropischer Baum mit dicken, glänzenden Blättern. Nach dem Kauf kann er wegen der veränderten Licht- und Temperaturverhältnisse untere Blätter abwerfen.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Wohnzimmer, hell am Fenster. Nachts ist der Raum kühl, tagsüber erwärmt er sich manchmal auf ~18°C. Besonders wichtig ist es, kalte Erde und Zugluft zu vermeiden. |
| Beobachtungen | Neuer Gummibaum aus dem Handel (Kauf ~2 Wochen vor der Inspektion). Zwei Blätter sind abgefallen, das unterste wird gelb. Das Substrat war feucht geblieben und hatte einen leichten weißen Belag. |
| Erde und Drainage | Substrat noch leicht feucht. Drainage: vorhanden. |
| Bewertung / Risiken | Die unteren Blätter vergilben und fallen ~2 Wochen nach dem Kauf ab, das Substrat blieb feucht. Eine Eingewöhnungsreaktion ist wahrscheinlich, aber auch Staunässe auf dem kühlen Boden ist möglich. |

### Bereits erledigt
Der weiße Belag wurde entfernt. Der Ficus steht jetzt auf einem fahrbaren Pflanzenroller in der Mitte des Fensters, etwa 40–50 cm vom Heizkörper entfernt.

### Empfohlene Verbesserungen
Nicht gießen, bevor das obere Drittel abgetrocknet ist. Vom kalten Boden isolieren oder anheben und vor Zugluft schützen. Den wöchentlichen Blattfall notieren. Wenn die Verluste zunehmen, die Wurzeln untersuchen.

**Umtopfen:** Nicht dringend

### Pflege-Updates
- 22.11.2026: Auf der Liste der vorrangigen Arbeiten aus der Inspektion: Substrat noch feucht und untere Blätter fallen ab, vorerst beobachten ohne erneutes Gießen.
- 01.12.2026: Gießen bestätigt, Wassermenge nicht angegeben. Nächste Kontrolle 06.12.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Am besten 18–26 °C, im Winter 17–22 °C. Eine längere Temperatur um 12–14 °C ist unerwünscht. |
| Luftfeuchtigkeit | Etwa 40–60%. Feuchtere Luft ist hilfreich, ersetzt aber nicht das richtige Gießen. |
| Licht | Sehr hell, diffuses Licht. Im Wohnzimmer sind 40–50 cm vom Fenster bei echtem Tageslicht akzeptabel. |
| Erde / Gefäß | Gut durchlässige Ficus-Mischung mit Perlite, keine Untersetzer mit stehendem Wasser. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert für den Abstand zwischen den Wassergaben bei gesundem Zustand, kein verbindlicher Plan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 10–16 Tage, alle 5–6 Tage prüfen |
| Sommer (Juni–August) | 7–12 Tage, 2-mal pro Woche prüfen |
| Herbst (September–November) | 12–20 Tage, alle 6–7 Tage prüfen |
| Winter (Dezember–Februar) | 15–28 Tage, alle 7–10 Tage prüfen |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Nach dem Kauf vergilbten die unteren Blätter, die Erde ist noch etwas feucht. Bis die oberen 4–5 cm abgetrocknet sind und unten keine nasse Schicht mehr ist, ist Gießen NICHT nötig. Alle 4–5 Tage prüfen. |
| Methode | Wenn gegossen werden kann, den Topf vom Pflanzenroller an einen Platz stellen, an dem Wasser ablaufen kann, und nach und nach am Rand entlang gießen, nicht an den Stammansatz. |
| Menge / Wasser | Für einen Topf von ~18–22 cm mit 250–350 ml beginnen, Richtwert ~300–550 ml, bis wenig Wasser abläuft. Wasser 20–24 °C (in einem kühlen Raum nicht kalt). |
| Nach dem Gießen | Nach 15–20 Minuten die Reste weggießen. Bei 12–15 °C und langsamem Abtrocknen den Abstand verlängern und nicht versuchen, ein vergilbendes Blatt mit zusätzlichem Wasser zu „retten“. |

### Kontrolle nach der Pflege
Anzahl der pro Woche abgefallenen Blätter, neue Verluste und eine Feuchtigkeitskontrolle vor dem Gießen. Während der Eingewöhnung nicht düngen.

Nächste planmäßige Kontrolle laut bisherigem Kalender: 27.11.2026. Gießen nur nach Zustand.$md$),
('6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', 'RU', 'Фикус каучуконосный (новый)', $md$**Идентификация:** Высокая уверенность по листьям и этикетке · **Осмотр:** 22.11.2026

### Что это за растение
Каучуконосный фикус — долговечное тропическое дерево с толстыми глянцевыми листьями. После покупки может сбрасывать нижние листья из-за смены света и температуры.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Зал, светло у окна. Ночью комната прохладная, иногда нагрев днём до ~18°C. Особенно важно не допускать холодного субстрата и сквозняков. |
| Наблюдения | Новый фикус каучуконосный из магазина (покупка за ~2 недели до осмотра). Упали два листа, нижний желтеет. В субстрате сохранялась влага и был небольшой белый налёт. |
| Грунт и дренаж | Субстрат ещё слегка влажен. Дренаж: есть. |
| Оценка / риски | Нижние листья желтеют и опадают спустя ~2 недели после покупки, субстрат оставался влажным. Адаптация вероятна, но переувлажнение на прохладном полу тоже возможно. |

### Что уже сделано
Белый налёт удалён, фикус поставлен на мобильную подставку у середины окна, примерно в 40–50 см от батареи.

### Что рекомендуется улучшить
Не поливать, пока верхняя треть не просохнет. Утеплить/поднять от холодного пола и держать вдали от сквозняка. Записывать еженедельный листопад. Если потери усиливаются, осмотреть корни.

**Пересадка:** Нет срочной

### Обновления ухода
- 22.11.2026: В списке первоочередных работ по осмотру: ещё влажный субстрат и опадение нижних листьев, пока наблюдение без нового полива.
- 01.12.2026: Полив подтверждён, объём воды не указан. Следующая проверка 06.12.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Лучше 18–26 °C, зимой 17–22 °C. Длительная температура около 12–14 °C нежелательна. |
| Влажность воздуха | Около 40–60%. Более влажный воздух полезен, но не заменяет правильный полив. |
| Освещение | Очень светло, рассеянный свет. В зале 40–50 см от окна приемлемо при реальном дневном освещении. |
| Грунт / ёмкость | Хорошо дренируемая смесь для фикусов с перлитом, никаких застойных поддонов. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 10–16 дней, проверять каждые 5–6 дней |
| Лето (июнь–август) | 7–12 дней, проверять 2 раза в неделю |
| Осень (сентябрь–ноябрь) | 12–20 дней, проверять каждые 6–7 дней |
| Зима (декабрь–февраль) | 15–28 дней, проверять каждые 7–10 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | После покупки нижние листья желтели, почва ещё влажновата. До просыхания 4–5 см и отсутствия мокрого слоя у дна полив НЕ нужен. Проверять каждые 4–5 дней. |
| Способ | При готовности полить переставить горшок с колёсной подставки в место со стоком, лить постепенно вдоль края, не в основание ствола. |
| Количество / вода | Для горшка ~18–22 см начать с 250–350 мл, ориентир ~300–550 мл до слабого стока. Вода 20–24 °C (не холодная в прохладной комнате). |
| После полива | Через 15–20 минут слить остатки. При 12–15 °C и медленном просыхании интервал увеличивать, не пытаться «спасти» желтеющий лист дополнительной водой. |

### Контроль после ухода
Число опавших листьев за неделю, появление новых потерь и проверка влажности перед поливом. Не подкармливать в период адаптации.

Ближайшая плановая проверка по прежнему календарю: 27.11.2026. Полив только по состоянию.$md$),
('21502ac5-7484-5d67-b357-84fa26655d52', 'EN', 'Ginseng fig', $md$**Identification:** High confidence from the characteristic thickened base · **Inspection:** 22.11.2026

### What this plant is
A bonsai form of Ficus microcarpa with strong storage roots. It normally drops some of its leaves when conditions change and likes steady light.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Living room, windowsill by the window above the radiator. Do not let the roots overheat, and protect it from the cold glass. |
| Observations | The Ficus microcarpa "Ginseng" has been growing for several years. The crown looks healthy, and the roots are thickened and stand above the soil. The substrate was somewhat dry at the inspection. |
| Soil and drainage | Somewhat dry soil. Drainage: inner pot. |
| Assessment / risks | The crown was in good condition at the inspection, and the root ball seems somewhat dry. There are no clear signs of disease. |

### Already done
The inner pot sits in a cachepot, so it is important to pour away excess water.

### Recommended improvements
Water evenly once the top 2–3 cm have dried out and there is no wetness further down. In spring, check whether the pot has become too tight. Protect it from the heating below the windowsill.

**Repotting:** Assess in spring

### Care updates
- 23.11.2026: Watered as recommended, volume not reported. Soil condition at the 22.11.2026 inspection: somewhat dry soil. Moisture after watering was not measured, check on 30.11.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 18–27 °C, in winter preferably 16–22 °C. |
| Air humidity | 45–65%. Avoid very dry heat. |
| Light | A bright windowsill without icy contact with the glass. |
| Soil / container | Airy bonsai/ficus mix, drainage holes. |

### Watering frequency by season
*The number of days is a typical guide to the interval between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 5–9 days, check every 3–4 days |
| Summer (June–August) | 4–7 days, check every 2–3 days |
| Autumn (September–November) | 7–12 days, check every 4–5 days |
| Winter (December–February) | 9–18 days, check every 5–6 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | Check every 5–7 days. If the top 2–3 cm are dry and the middle is not wet, water. It is better to avoid the whole root ball drying out completely. |
| Method | Lift the inner pot out of the decorative one. Pour in a small circle, avoiding the exposed roots and the base of the trunk. |
| Amount / water | For the ~13–16 cm inner pot, 120–200 ml as a guide. Up to ~200–300 ml is sometimes needed before the first small amount drains out. Water at 20–24 °C. |
| After watering | Let it drain for 15 minutes and remove the water from the outer cachepot. Avoid abrupt cycles of "dry dust, then swamp". |

### Check after care
Changes in crown density, the moisture of the lower part of the substrate, and whether the plant may be outgrowing its pot.

Next planned check according to the previous calendar: 30.11.2026. Water only according to condition.$md$),
('21502ac5-7484-5d67-b357-84fa26655d52', 'DE', 'Ginseng-Feige', $md$**Bestimmung:** Hohe Sicherheit anhand der charakteristischen verdickten Basis · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Eine Bonsai-Form der Ficus microcarpa mit kräftigen Speicherwurzeln. Wirft bei veränderten Bedingungen normalerweise einen Teil der Blätter ab und mag gleichmäßiges Licht.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Wohnzimmer, Fensterbank am Fenster über dem Heizkörper. Die Wurzeln nicht überhitzen und vor dem kalten Glas schützen. |
| Beobachtungen | Die Ficus microcarpa „Ginseng“ wächst seit mehreren Jahren, die Krone sieht gesund aus, die Wurzeln sind verdickt und ragen über die Erde. Das Substrat war bei der Inspektion etwas trocken. |
| Erde und Drainage | Etwas trockene Erde. Drainage: Innentopf. |
| Bewertung / Risiken | Die Krone war bei der Inspektion in gutem Zustand, der Wurzelballen wirkt etwas trocken. Keine deutlichen Krankheitsanzeichen. |

### Bereits erledigt
Der Innentopf steht in einem Übertopf, überschüssiges Wasser muss unbedingt weggegossen werden.

### Empfohlene Verbesserungen
Gleichmäßig gießen, wenn die oberen 2–3 cm abgetrocknet sind und es darunter nicht mehr nass ist. Im Frühjahr prüfen, ob der Topf zu eng geworden ist. Vor der Heizung unter der Fensterbank schützen.

**Umtopfen:** Im Frühjahr beurteilen

### Pflege-Updates
- 23.11.2026: Nach Empfehlung gegossen, Menge nicht mitgeteilt. Zustand der Erde bei der Inspektion am 22.11.2026: etwas trockene Erde. Feuchtigkeit nach dem Gießen nicht gemessen, Kontrolle am 30.11.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | 18–27 °C, im Winter vorzugsweise 16–22 °C. |
| Luftfeuchtigkeit | 45–65%. Sehr trockene Hitze vermeiden. |
| Licht | Helle Fensterbank ohne Kontakt mit dem eiskalten Glas. |
| Erde / Gefäß | Luftdurchlässige Bonsai-/Ficus-Mischung, Abzugslöcher. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert für den Abstand zwischen den Wassergaben bei gesundem Zustand, kein verbindlicher Plan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 5–9 Tage, alle 3–4 Tage prüfen |
| Sommer (Juni–August) | 4–7 Tage, alle 2–3 Tage prüfen |
| Herbst (September–November) | 7–12 Tage, alle 4–5 Tage prüfen |
| Winter (Dezember–Februar) | 9–18 Tage, alle 5–6 Tage prüfen |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Alle 5–7 Tage prüfen. Wenn die oberen 2–3 cm trocken sind und die Mitte nicht nass ist, gießen. Ein vollständiges Austrocknen des gesamten Wurzelballens besser vermeiden. |
| Methode | Den Innentopf aus dem Übertopf nehmen. In einem kleinen Kreis gießen und dabei die freiliegenden Wurzeln und den Stammansatz aussparen. |
| Menge / Wasser | Für den Innentopf von ~13–16 cm Richtwert 120–200 ml, bis zum ersten geringen Ablauf sind manchmal ~200–300 ml nötig. Wasser 20–24 °C. |
| Nach dem Gießen | 15 Minuten abtropfen lassen, Wasser aus dem Übertopf entfernen. Abrupte Wechsel zwischen „trockenem Staub und Sumpf“ vermeiden. |

### Kontrolle nach der Pflege
Veränderungen der Kronendichte, Feuchtigkeit im unteren Teil des Substrats, mögliches Herauswachsen aus dem Topf.

Nächste planmäßige Kontrolle laut bisherigem Kalender: 30.11.2026. Gießen nur nach Zustand.$md$),
('21502ac5-7484-5d67-b357-84fa26655d52', 'RU', 'Фикус микрокарпа ‘Ginseng’', $md$**Идентификация:** По характерному утолщённому основанию — высокая уверенность · **Осмотр:** 22.11.2026

### Что это за растение
Бонсайная форма фикуса микрокарпа с мощными запасающими корнями. Нормально сбрасывает часть листьев при смене условий, любит стабильный свет.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Зал, подоконник у окна над радиатором. Не перегревать корни, беречь от холодного стекла. |
| Наблюдения | Фикус микрокарпа «Ginseng» живёт несколько лет, крона выглядит здоровой, корни утолщённые и над грунтом. Субстрат на осмотре суховат. |
| Грунт и дренаж | Суховатый грунт. Дренаж: внутренний горшок. |
| Оценка / риски | Крона на осмотре благополучна, ком кажется суховатым. Явных признаков заболевания нет. |

### Что уже сделано
Внутренний горшочек находится в кашпо, важно сливать излишки.

### Что рекомендуется улучшить
При пересыхании верхних 2–3 см и отсутствии сырости ниже поливать равномерно. Весной проверить, не стало ли тесно в горшке. Защищать от отопления под подоконником.

**Пересадка:** Оценить весной

### Обновления ухода
- 23.11.2026: Полито по рекомендациям, объём не сообщён. Состояние грунта на осмотре 22.11.2026: суховатый грунт. Влажность после полива не измерялась, контроль 30.11.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | 18–27 °C, зимой предпочтительно 16–22 °C. |
| Влажность воздуха | 45–65%. Не допускать очень сухого жара. |
| Освещение | Светлый подоконник без ледяного контакта со стеклом. |
| Грунт / ёмкость | Воздухопроницаемая смесь для бонсай/фикусов, отверстия. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 5–9 дней, проверять каждые 3–4 дня |
| Лето (июнь–август) | 4–7 дней, проверять каждые 2–3 дня |
| Осень (сентябрь–ноябрь) | 7–12 дней, проверять каждые 4–5 дней |
| Зима (декабрь–февраль) | 9–18 дней, проверять каждые 5–6 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Проверять каждые 5–7 дней. Если верхние 2–3 см сухие и середина не сырая, полить. Полного пересыхания всего корневого кома лучше избегать. |
| Способ | Достать внутренний горшок из декоративного. Лить по небольшому кругу, обойдя оголённые корни и основание ствола. |
| Количество / вода | Для внутреннего горшка ~13–16 см ориентир 120–200 мл, до первого малого стока иногда нужно ~200–300 мл. Вода 20–24 °C. |
| После полива | Дать стечь 15 минут, убрать воду из внешнего кашпо. Не допускать резких циклов «сухая пыль — болото». |

### Контроль после ухода
Изменения плотности кроны, влажность нижней части субстрата, возможное перерастание горшка.

Ближайшая плановая проверка по прежнему календарю: 30.11.2026. Полив только по состоянию.$md$),
('84fafe5f-36a8-5130-8559-9fe8322d02f3', 'EN', 'Mammillaria cactus (presumed)', $md$**Identification:** Genus presumed from the spines, not confirmed without flowering (provisional, identification uncertain) · **Inspection:** 22.11.2026

### What this plant is
A desert cactus with several cylindrical segments. In the cool winter period many species enter an almost dry dormancy.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Living room, bright windowsill. In winter as bright as possible, dry and without overwatering. |
| Observations | A small clump of several cylindrical stems, presumably a Mammillaria. It has grown noticeably over two years, with no visible problems. |
| Soil and drainage | Dryness needs to be checked. Drainage: small inner pot. |
| Assessment / risks | An enlarged clump with no problems visible in the photos. The pot may become too tight, but that does not mean it needs watering immediately. |

### Already done
The size of the small inner pot was inspected. Repotting is worth checking in spring rather than urgently.

### Recommended improvements
In winter, drop the "every two weeks regardless of the soil" routine. In spring, after inspecting the roots, pot it on into a not-too-wide pot with a mineral mix.

**Repotting:** March–April 2027

### Care updates
- 17.11.2026: Last actual watering. Next check 06.12.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | In summer 18–30 °C, during a dry overwintering usually 8–15 °C, frost-free. In a warm room, watch out for etiolation (stretching). |
| Air humidity | 30–50%, excess dampness is undesirable. |
| Light | The brightest possible windowsill, sun after gradual acclimatisation. |
| Soil / container | Cactus mix with a high proportion of pumice/perlite/coarse sand, with drainage holes. |

### Watering frequency by season
*The number of days is a typical guide to the interval between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | Every 2–4 weeks once completely dry, check every 10–14 days |
| Summer (June–August) | About every 10–20 days in hot weather, only when completely dry |
| Autumn (September–November) | 2–4 weeks depending on dryness and temperature |
| Winter (December–February) | Almost no watering during a cool overwintering, rarely in a warm one, often 4–8+ weeks |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | For the presumed Mammillaria, the soil must dry out completely in November–December. When kept cool and with firm stems, it can go without water for weeks. |
| Method | If the small pot stands somewhere warm and the stems have clearly shrivelled over a long period, take it out of the cachepot and carefully water the soil without wetting the stems. |
| Amount / water | Small pot ~7–9 cm: as a guide 40–80 ml ONLY when there are signs it is needed, not once every two weeks. Water at 18–22 °C, without additives. |
| After watering | Let the water drain away completely and put the pot back dry. Avoid winter watering in cold, wet soil, and do not mist the cactus. |

### Check after care
Shrivelling of the stems, complete dryness of the substrate, and whether it needs potting on into a slightly larger pot.

Next planned check according to the previous calendar: 06.12.2026. Water only according to condition.$md$),
('84fafe5f-36a8-5130-8559-9fe8322d02f3', 'DE', 'Mammillarie (vorläufig)', $md$**Bestimmung:** Gattung anhand der Dornen vermutet, ohne Blüte nicht bestätigt (vorläufig, Bestimmung unsicher) · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Ein Wüstenkaktus mit mehreren zylindrischen Segmenten. In der kühlen Winterzeit gehen viele Arten in eine fast trockene Ruhephase.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Wohnzimmer, helle Fensterbank. Im Winter so hell wie möglich, trocken und ohne Staunässe. |
| Beobachtungen | Ein kleiner Horst aus mehreren zylindrischen Trieben, vermutlich eine Mammillarie. In zwei Jahren deutlich gewachsen, keine sichtbaren Probleme. |
| Erde und Drainage | Trockenheit muss geprüft werden. Drainage: kleiner Innentopf. |
| Bewertung / Risiken | Ein gewachsener Horst, auf den Fotos keine sichtbaren Probleme. Der Topf kann eng werden, das bedeutet aber nicht, dass sofort gegossen werden muss. |

### Bereits erledigt
Die Größe des kleinen Innentopfs wurde geprüft. Ein Umtopfen sollte im Frühjahr geprüft werden, nicht dringend.

### Empfohlene Verbesserungen
Im Winter das Schema „alle zwei Wochen, unabhängig von der Erde“ streichen. Im Frühjahr nach Kontrolle der Wurzeln in einen nicht zu breiten Topf mit mineralischer Mischung umsetzen.

**Umtopfen:** März–April 2027

### Pflege-Updates
- 17.11.2026: Tatsächlich letzte Wassergabe. Nächste Kontrolle 06.12.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Im Sommer 18–30 °C, bei trockener Überwinterung meist 8–15 °C, frostfrei. In einem warmen Raum auf Vergeilen achten. |
| Luftfeuchtigkeit | 30–50%, übermäßige Feuchtigkeit ist unerwünscht. |
| Licht | Möglichst helle Fensterbank, Sonne nach schrittweiser Gewöhnung. |
| Erde / Gefäß | Kakteenerde mit hohem Anteil an Bims/Perlite/grobem Sand und mit Abzugslöchern. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert für den Abstand zwischen den Wassergaben bei gesundem Zustand, kein verbindlicher Plan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | Alle 2–4 Wochen bei vollständigem Abtrocknen, alle 10–14 Tage prüfen |
| Sommer (Juni–August) | Etwa alle 10–20 Tage bei Hitze, nur bei völliger Trockenheit |
| Herbst (September–November) | 2–4 Wochen je nach Trockenheit und Temperatur |
| Winter (Dezember–Februar) | Bei kühler Überwinterung fast kein Gießen, bei warmer selten, oft 4–8+ Wochen |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Bei der vermuteten Mammillarie muss die Erde im November–Dezember vollständig abtrocknen. Bei kühler Haltung und festen Trieben kann die Pflanze wochenlang ohne Wasser auskommen. |
| Methode | Wenn das Töpfchen warm steht und die Triebe über längere Zeit deutlich geschrumpft sind, aus dem Übertopf nehmen und die Erde vorsichtig durchgießen, ohne die Triebe zu benetzen. |
| Menge / Wasser | Töpfchen ~7–9 cm: Richtwert 40–80 ml NUR bei Anzeichen von Bedarf, nicht einmal alle zwei Wochen. Wasser 18–22 °C, ohne Zusätze. |
| Nach dem Gießen | Das Wasser vollständig ablaufen lassen und den Topf trocken zurückstellen. Gießen im Winter bei kalter, nasser Erde vermeiden, den Kaktus nicht besprühen. |

### Kontrolle nach der Pflege
Schrumpfen der Triebe, vollständige Trockenheit des Substrats, ob ein Umsetzen in einen etwas größeren Topf nötig ist.

Nächste planmäßige Kontrolle laut bisherigem Kalender: 06.12.2026. Gießen nur nach Zustand.$md$),
('84fafe5f-36a8-5130-8559-9fe8322d02f3', 'RU', 'Кактус (маммиллярия, предположительно)', $md$**Идентификация:** Род предполагаемый по колючкам, без цветения не подтверждён (определение предварительное, неуверенное) · **Осмотр:** 22.11.2026

### Что это за растение
Пустынный кактус с несколькими цилиндрическими сегментами. Во время зимней прохлады у многих видов наступает почти сухой покой.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Зал, светлый подоконник. Зимой максимально светло, сухо и без переувлажнения. |
| Наблюдения | Кустик из нескольких цилиндрических стеблей, предположительно маммиллярия. За два года заметно разросся, видимых проблем нет. |
| Грунт и дренаж | Требуется проверка сухости. Дренаж: малый внутренний горшок. |
| Оценка / риски | Разросшийся кустик, видимых проблем по фотографиям нет. Горшок может стать тесным, это не означает, что нужен немедленный полив. |

### Что уже сделано
Осмотрен размер внутреннего маленького горшочка. Пересадку целесообразно проверить весной, а не срочно.

### Что рекомендуется улучшить
Зимой исключить схему «каждые две недели независимо от грунта». Весной после осмотра корней перевалить в не слишком широкий горшок с минеральной смесью.

**Пересадка:** Март–апрель 2027

### Обновления ухода
- 17.11.2026: Фактический последний полив. Следующая проверка 06.12.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Летом 18–30 °C, при сухой зимовке обычно 8–15 °C, без заморозков. В тёплой комнате следить за вытягиванием. |
| Влажность воздуха | 30–50%, излишняя сырость нежелательна. |
| Освещение | Максимально светлый подоконник, солнце после постепенного приучения. |
| Грунт / ёмкость | Кактусная смесь с большим количеством пемзы/перлита/крупного песка и отверстиями. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | Через 2–4 недели при полном просыхании, проверять каждые 10–14 дней |
| Лето (июнь–август) | Примерно 10–20 дней при жаре, только при полной сухости |
| Осень (сентябрь–ноябрь) | 2–4 недели по сухости и температуре |
| Зима (декабрь–февраль) | При прохладной зимовке почти без полива, в тёплой редко, часто 4–8+ недель |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Для предполагаемой маммиллярии в ноябре–декабре грунт должен полностью просохнуть. При прохладном содержании и плотных стеблях можно не поливать неделями. |
| Способ | Если горшочек стоит в тепле и за длительное время явно сморщились стебли, вынуть его из кашпо и осторожно пролить грунт, не моча стебли. |
| Количество / вода | Горшочек ~7–9 см: ориентир 40–80 мл ТОЛЬКО при показаниях, а не раз в две недели. Вода 18–22 °C, без добавок. |
| После полива | Дать воде полностью уйти, вернуть сухим. Избегать зимнего полива в холодной мокрой земле, не опрыскивать кактус. |

### Контроль после ухода
Сморщивание стеблей, полную сухость субстрата, необходимость перевалки в горшок немного больше.

Ближайшая плановая проверка по прежнему календарю: 06.12.2026. Полив только по состоянию.$md$),
('985c76ca-5574-595d-b9a6-f451f857865f', 'EN', 'Variegated golden pothos', $md$**Identification:** High confidence from the variegated leaves (variegated form) · **Inspection:** 22.11.2026

### What this plant is
A tropical climbing aroid. The yellowish patches on the leaves are normal variegation. It can trail or climb upwards on a support.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Living room, windowsill, on a white stand. Bright diffuse light without a hot air flow is preferable. |
| Observations | Variegated pothos: the yellow-green leaf pattern is normal for the cultivar. One leaf has a brown spot, and part of the shoot is bare. |
| Soil and drainage | Dry down to 6 cm. Drainage: inner pot. |
| Assessment / risks | A few brown edges and a bare shoot, while the leaves are alive. Dryness down to 6 cm calls for a check whether the whole root zone has dried out. |

### Already done
The stem was checked: flexible and alive. A small foreign seedling is visible in the pot. The soil is dry at a depth of ~6 cm.

### Recommended improvements
Do not cut back the long shoot just because it is bare. In spring, cuttings can be rooted to make the plant bushier. Remove the foreign seedling if it is in the way.

**Repotting:** Depending on condition, in spring

### Care updates
- 23.11.2026: Watered as recommended, volume not reported. Soil condition at the 22.11.2026 inspection: dry down to 6 cm. Moisture after watering was not measured, check on 30.11.2026.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 18–28 °C, in winter preferably 16–22 °C. |
| Air humidity | 40–65%. During the heating season it helps not to place it in a hot air flow. |
| Light | Bright diffuse light. In deep shade the variegation decreases. |
| Soil / container | Loose aroid substrate, drainage is essential. |

### Watering frequency by season
*The number of days is a typical guide to the interval between waterings for a healthy plant, not a mandatory schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 7–12 days, check every 4–5 days |
| Summer (June–August) | 5–9 days, check every 3–4 days |
| Autumn (September–November) | 9–16 days, check every 5–6 days |
| Winter (December–February) | 12–22 days, check every 6–8 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | It was dry down to 6 cm, so check the lower third first. Water when the top half has dried out and there is no standing moisture further down. Check once every 5–7 days. |
| Method | Lift the inner pot off the white stand and pour in a circle twice, a couple of minutes apart, letting the water pass through the soil. |
| Amount / water | For a ~12–15 cm pot, start with 120–180 ml, as a guide ~180–300 ml until a little water drains out. Water at 20–24 °C. |
| After watering | Let it drain for 15 minutes and remove the water. If the water runs straight through but the middle stays dry, you can moisten it once from below for 5–8 minutes and drain it thoroughly. |

### Check after care
Development of the leaves at the shoot tips and spreading of the brown areas, condition of the young shoots.

Next planned check according to the previous calendar: 30.11.2026. Water only according to condition.$md$),
('985c76ca-5574-595d-b9a6-f451f857865f', 'DE', 'Goldene Efeutute (panaschierte Form)', $md$**Bestimmung:** Hohe Sicherheit anhand der panaschierten Blätter (panaschierte Form) · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Eine tropische Kletterpflanze aus der Familie der Aronstabgewächse. Die gelblichen Flecken auf den Blättern sind normale Panaschierung. Sie kann herabhängen oder an einer Stütze nach oben wachsen.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Wohnzimmer, Fensterbank auf einem weißen Ständer. Helles, diffuses Licht ohne heißen Luftstrom ist zu bevorzugen. |
| Beobachtungen | Panaschierte Efeutute: Das gelbgrüne Blattmuster ist für die Sorte normal. Ein Blatt hat einen braunen Fleck, ein Teil des Triebs ist kahl. |
| Erde und Drainage | Trocken bis 6 cm. Drainage: Innentopf. |
| Bewertung / Risiken | Einige braune Ränder und ein kahler Trieb bei lebenden Blättern. Die Trockenheit bis 6 cm erfordert eine Prüfung, ob die gesamte Wurzelzone ausgetrocknet ist. |

### Bereits erledigt
Der Stängel wurde geprüft: biegsam und lebendig. Ein kleiner fremder Keimling im Topf ist zu sehen. Die Erde ist in ~6 cm Tiefe trocken.

### Empfohlene Verbesserungen
Den langen Trieb nicht nur wegen der Kahlheit zurückschneiden. Im Frühjahr können Stecklinge bewurzelt werden, damit die Pflanze dichter wird. Den fremden Sämling entfernen, wenn er stört.

**Umtopfen:** Je nach Zustand im Frühjahr

### Pflege-Updates
- 23.11.2026: Nach Empfehlung gegossen, Menge nicht mitgeteilt. Zustand der Erde bei der Inspektion am 22.11.2026: trocken bis 6 cm. Feuchtigkeit nach dem Gießen nicht gemessen, Kontrolle am 30.11.2026.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | 18–28 °C, im Winter möglichst 16–22 °C. |
| Luftfeuchtigkeit | 40–65%. In der Heizperiode besser nicht in einen heißen Luftstrom stellen. |
| Licht | Hell und diffus. In tiefem Schatten nimmt die Panaschierung ab. |
| Erde / Gefäß | Lockeres Substrat für Aronstabgewächse, Drainage unbedingt erforderlich. |

### Gießhäufigkeit nach Jahreszeit
*Die Zahl der Tage ist ein typischer Richtwert für den Abstand zwischen den Wassergaben bei gesundem Zustand, kein verbindlicher Plan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 7–12 Tage, alle 4–5 Tage prüfen |
| Sommer (Juni–August) | 5–9 Tage, alle 3–4 Tage prüfen |
| Herbst (September–November) | 9–16 Tage, alle 5–6 Tage prüfen |
| Winter (Dezember–Februar) | 12–22 Tage, alle 6–8 Tage prüfen |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Es war bis 6 cm trocken, zuerst das untere Drittel prüfen. Gießen, wenn die obere Hälfte abgetrocknet ist und darunter keine stehende Nässe ist. Einmal alle 5–7 Tage prüfen. |
| Methode | Den Innentopf vom weißen Ständer nehmen und zweimal im Abstand von ein paar Minuten im Kreis gießen, damit das Wasser durch die Erde laufen kann. |
| Menge / Wasser | Für einen Topf von ~12–15 cm mit 120–180 ml beginnen, Richtwert ~180–300 ml, bis wenig Wasser abläuft. Wasser 20–24 °C. |
| Nach dem Gießen | 15 Minuten abtropfen lassen und das Wasser entfernen. Wenn das Wasser sofort durchläuft, die Mitte aber trocken bleibt, kann einmalig 5–8 Minuten von unten befeuchtet und danach gründlich abgegossen werden. |

### Kontrolle nach der Pflege
Entwicklung der Blätter an den Triebspitzen und Ausbreitung der braunen Stellen, Zustand der jungen Triebe.

Nächste planmäßige Kontrolle laut bisherigem Kalender: 30.11.2026. Gießen nur nach Zustand.$md$),
('985c76ca-5574-595d-b9a6-f451f857865f', 'RU', 'Эпипремнум пестролистный', $md$**Идентификация:** Высокая уверенность по пёстрым листьям (пестролистная форма) · **Осмотр:** 22.11.2026

### Что это за растение
Тропическая лиана ароидных. Желтоватые пятна на листьях — нормальная вариегатность. Может свисать или расти вверх с опорой.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Зал, подоконник на белой подставке. Предпочтителен яркий рассеянный свет без горячего потока. |
| Наблюдения | Пестролистный эпипремнум: жёлто-зелёный рисунок листьев нормален для сорта. Один лист имеет коричневое пятно, часть побега оголена. |
| Грунт и дренаж | Сухо до 6 см. Дренаж: внутренний горшок. |
| Оценка / риски | Несколько коричневых краёв и оголённый побег при живых листьях. Сухость до 6 см требует проверки, не пересушена ли вся корневая зона. |

### Что уже сделано
Проверен стебель: гибкий и живой. Небольшой посторонний росток в горшке заметен. Почва сухая на глубине ~6 см.

### Что рекомендуется улучшить
Не срезать длинный побег лишь из-за оголения. Весной можно укоренить черенки для уплотнения. Удалить посторонний сеянец, если он мешает.

**Пересадка:** По состоянию весной

### Обновления ухода
- 23.11.2026: Полито по рекомендациям, объём не сообщён. Состояние грунта на осмотре 22.11.2026: сухо до 6 см. Влажность после полива не измерялась, контроль 30.11.2026.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | 18–28 °C, зимой желательно 16–22 °C. |
| Влажность воздуха | 40–65%. В отопительный сезон полезно не ставить в горячий поток. |
| Освещение | Яркий рассеянный. В сильной тени вариегатность уменьшается. |
| Грунт / ёмкость | Рыхлый субстрат для ароидных, обязательный дренаж. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 7–12 дней, проверять каждые 4–5 дней |
| Лето (июнь–август) | 5–9 дней, проверять каждые 3–4 дня |
| Осень (сентябрь–ноябрь) | 9–16 дней, проверять каждые 5–6 дней |
| Зима (декабрь–февраль) | 12–22 дня, проверять каждые 6–8 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Было сухо до 6 см, прежде проверить нижнюю треть. Полить, когда верхняя половина подсохла, а ниже нет застойной влаги. Проверять раз в 5–7 дней. |
| Способ | Вынуть внутренний горшок с белой подставки, лить по кругу дважды с интервалом пару минут, позволяя воде пройти через грунт. |
| Количество / вода | Для горшка ~12–15 см начать со 120–180 мл, ориентир ~180–300 мл до малого стока. Вода 20–24 °C. |
| После полива | Стечь 15 минут и убрать воду. Если вода сразу убегает, но середина сухая, можно разово увлажнить снизу 5–8 минут и тщательно слить. |

### Контроль после ухода
Развитие верхушечных листьев и расширение коричневых участков, состояние молодых побегов.

Ближайшая плановая проверка по прежнему календарю: 30.11.2026. Полив только по состоянию.$md$),
('bfaab70a-a4e0-55fb-be13-29b014309375', 'EN', 'Dancing bones cactus (rhipsalis-like cactus)', $md$**Identification:** Provisional identification, possibly a closely related epiphytic cactus · **Inspection:** 22.11.2026

### What this plant is
A forest epiphytic cactus with numerous cylindrical segments. Unlike Mammillaria, it does not like prolonged drying out in strong heat.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Kitchen, after being moved. Avoid the stream of hot air from the radiator. |
| Observations | A branching epiphytic cactus, a Hatiora/rhipsalis-like plant. Most segments are green, with some old brown patches inside. |
| Soil and drainage | A separate inner pot was found in the yellow cachepot. The drainage holes still need checking. |
| Assessment / risks | Repotting in December is not needed. Check whether the water can drain and do not let water stand in the cachepot. |

### Already done
02.12.2026: an inner pot was discovered in the cachepot. The plant was watered, the amount of water was not specified.

### Recommended improvements
Check the drainage holes of the inner pot and remove water from the cachepot. In spring, assess the substrate and the root system.

**Repotting:** Not before spring 2027, depending on condition

### Care updates
- 02.12.2026: watering confirmed, the plant was watered. The amount of water is unknown, and the moisture before watering was not reported. A separate inner pot was found inside the yellow decorative cachepot.
- 02.12.2026: the December repotting was cancelled. No repotting is needed until spring 2027. The drainage holes in the bottom still need checking, and no water may be left in the cachepot.
- 04.12.2026: check for water in the cachepot.
- 09.12.2026: next moisture check.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 18–25 °C during growth, in winter usually 12–19 °C, without chilling wet roots. |
| Air humidity | 40–65%, avoid the overly dry air from the radiator. |
| Light | Bright diffused light, gentle morning/evening sun is acceptable. |
| Soil / container | Epiphytic mix (bark, perlite, a little soil) that lets water through quickly. |

### Watering frequency by season
*The number of days is a typical guide between waterings for a healthy plant, not a fixed schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | Usually 7–12 days after the top 2–3 cm have dried, only in a pot with drainage |
| Summer (June–August) | 5–9 days in warm conditions, check more often |
| Autumn (September–November) | 9–15 days, once the soil has dried |
| Winter (December–February) | 14–25 days in cool conditions, without a complete prolonged drought. Less often during true dormancy |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | Watered on 02.12. The next moisture check is planned for around 09.12. Water only after the top 2–3 cm have dried. |
| Method | Lift the inner pot out of the cachepot, water slowly along the rim and let the water drain away completely. Do not wet the segments. |
| Amount / water | The exact volume has not been determined: water the small pot gradually until the first drops run out of the drainage holes. Water at 20–23 °C. |
| After watering | Empty the cachepot after watering, do not leave the roots standing in water. Make sure the drainage holes are open. |

### Check after care
After 02.12, check for water in the cachepot on 04.12 and the soil moisture on 09.12. In spring, assess the condition of the roots and the substrate.

Last watering: 02.12.2026. Next moisture check: 09.12.2026.$md$),
('bfaab70a-a4e0-55fb-be13-29b014309375', 'DE', 'Korallenkaktus / Flaschenkaktus (Rhipsalis-ähnlicher Kaktus)', $md$**Bestimmung:** Vorläufige Bestimmung, möglicherweise ein nah verwandter epiphytischer Kaktus · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Ein epiphytischer Waldkaktus mit zahlreichen zylindrischen Segmenten. Anders als die Mammillarie verträgt er langes Austrocknen bei großer Hitze schlecht.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Küche, nach dem Umstellen. Den Strom heißer Luft vom Heizkörper meiden. |
| Beobachtungen | Verzweigter epiphytischer Kaktus, eine Hatiora- bzw. Rhipsalis-ähnliche Pflanze. Die meisten Segmente sind grün, im Inneren gibt es alte braune Stellen. |
| Erde und Drainage | Im gelben Übertopf wurde ein separater Innentopf gefunden. Die Abzugslöcher sind noch zu prüfen. |
| Bewertung / Risiken | Ein Umtopfen im Dezember ist nicht nötig. Prüfen, ob das Wasser abfließen kann, und kein Wasser im Übertopf stehen lassen. |

### Bereits erledigt
02.12.2026: Im Übertopf wurde ein Innentopf entdeckt. Die Pflanze wurde gegossen, die Wassermenge wurde nicht genau angegeben.

### Empfohlene Verbesserungen
Die Abzugslöcher des Innentopfs prüfen, Wasser aus dem Übertopf entfernen. Im Frühjahr Substrat und Wurzelsystem beurteilen.

**Umtopfen:** Nicht vor Frühjahr 2027, je nach Zustand

### Pflege-Updates
- 02.12.2026: Gießen bestätigt, die Pflanze wurde gegossen. Die Wassermenge ist unbekannt, die Feuchte vor dem Gießen wurde nicht gemeldet. Im gelben Zierübertopf wurde ein separater Innentopf gefunden.
- 02.12.2026: Das Umtopfen im Dezember wurde abgesagt. Bis Frühjahr 2027 ist kein Umtopfen nötig. Die Abzugslöcher im Boden sind noch zu prüfen, im Übertopf darf kein Wasser stehen bleiben.
- 04.12.2026: Auf Wasser im Übertopf prüfen.
- 09.12.2026: Nächste Feuchtekontrolle.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Im Wachstum 18–25 °C, im Winter meist 12–19 °C, ohne dass nasse Wurzeln auskühlen. |
| Luftfeuchtigkeit | 40–65%, zu trockene Heizungsluft vermeiden. |
| Licht | Hell und indirekt, sanfte Morgen-/Abendsonne ist in Ordnung. |
| Erde / Gefäß | Epiphytenmischung (Rinde, Perlit, etwas Erde), die Wasser schnell durchlässt. |

### Gießhäufigkeit nach Jahreszeit
*Die Anzahl der Tage ist ein typischer Richtwert zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Zeitplan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | Meist 7–12 Tage, nachdem die oberen 2–3 cm abgetrocknet sind, nur im Topf mit Drainage |
| Sommer (Juni–August) | 5–9 Tage bei Wärme, häufiger kontrollieren |
| Herbst (September–November) | 9–15 Tage, je nach Abtrocknung |
| Winter (Dezember–Februar) | 14–25 Tage bei kühlem Stand, ohne völlige längere Trockenheit. Bei echter Ruhezeit seltener |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Am 02.12 gegossen. Nächste Feuchtekontrolle voraussichtlich am 09.12. Erst gießen, wenn die oberen 2–3 cm abgetrocknet sind. |
| Methode | Den Innentopf aus dem Übertopf nehmen, langsam am Rand entlang gießen und das Wasser vollständig ablaufen lassen. Die Segmente nicht benetzen. |
| Menge / Wasser | Die genaue Menge ist nicht festgelegt: den kleinen Topf nach und nach gießen, bis die ersten Tropfen aus den Abzugslöchern laufen. Wasser mit 20–23 °C. |
| Nach dem Gießen | Den Übertopf nach dem Gießen leeren, die Wurzeln nicht im Wasser stehen lassen. Sicherstellen, dass die Abzugslöcher frei sind. |

### Kontrolle nach der Pflege
Nach dem 02.12 am 04.12 auf Wasser im Übertopf prüfen, am 09.12 die Erdfeuchte. Im Frühjahr den Zustand von Wurzeln und Substrat beurteilen.

Letztes Gießen: 02.12.2026. Nächste Feuchtekontrolle: 09.12.2026.$md$),
('bfaab70a-a4e0-55fb-be13-29b014309375', 'RU', 'Хатиора (рипсалисоподобный кактус)', $md$**Идентификация:** Предварительная идентификация, возможен близкий эпифитный кактус · **Осмотр:** 22.11.2026

### Что это за растение
Лесной эпифитный кактус с многочисленными цилиндрическими сегментами. В отличие от маммиллярии, не любит длительного иссушения на сильной жаре.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Кухня, после перестановки. Избегать потока горячего воздуха от батареи. |
| Наблюдения | Ветвистый эпифитный кактус, хатиора/рипсалисоподобное растение. Большинство сегментов зелёные, внутри есть старые коричневые участки. |
| Грунт и дренаж | Найден отдельный внутренний горшочек в жёлтом кашпо. Отверстия ещё проверить. |
| Оценка / риски | Декабрьская пересадка не нужна. Оценить наличие стока и не допускать воды в кашпо. |

### Что уже сделано
02.12.2026: обнаружен внутренний горшок в кашпо. Растение полито, количество воды не уточнялось.

### Что рекомендуется улучшить
Проверить отверстия внутреннего горшка, удалять воду из кашпо. Весной оценить субстрат и корневую систему.

**Пересадка:** Не ранее весны 2027, по состоянию

### Обновления ухода
- 02.12.2026: полив подтверждён, растение полито. Объём воды неизвестен, влажность перед поливом не сообщалась. В жёлтом декоративном кашпо найден отдельный внутренний горшочек.
- 02.12.2026: декабрьская пересадка отменена. До весны 2027 пересадка не требуется. Отверстия в дне ещё проверить (дренаж), воду в кашпо не оставлять.
- 04.12.2026: контроль воды в кашпо.
- 09.12.2026: следующая проверка влажности.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | В росте 18–25 °C, зимой обычно 12–19 °C, без переохлаждения мокрых корней. |
| Влажность воздуха | 40–65%, избегать чрезмерно сухого воздуха радиатора. |
| Освещение | Яркий рассеянный, допустимо мягкое утреннее/вечернее солнце. |
| Грунт / ёмкость | Эпифитная смесь (кора, перлит, немного грунта), быстро пропускающая воду. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | Обычно 7–12 дней после просыхания верхних 2–3 см, только в горшке с дренажом |
| Лето (июнь–август) | 5–9 дней в тепле, чаще проверять |
| Осень (сентябрь–ноябрь) | 9–15 дней по просыханию |
| Зима (декабрь–февраль) | 14–25 дней при прохладе, без полной длительной засухи. При настоящем покое реже |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | 02.12 полито. Следующая проверка влажности ориентировочно 09.12. Поливать только после подсыхания верхних 2–3 см. |
| Способ | Вынуть внутренний горшочек из кашпо, поливать медленно по краю, дать воде полностью стечь. Не мочить сегменты. |
| Количество / вода | Точный объём не установлен: маленький горшок поливать постепенно, до первых капель стока. Вода 20–23 °C. |
| После полива | Опорожнять кашпо после полива, не оставлять корни в воде. Убедиться, что дренажные отверстия открыты. |

### Контроль после ухода
После 02.12 проверить воду в кашпо 04.12, влажность грунта 09.12. Весной оценить состояние корней и субстрата.

Последний полив: 02.12.2026. Следующая проверка влажности: 09.12.2026.$md$),
('db2c9185-0e17-502f-8b32-934793e9811f', 'EN', 'Flaming Katy (large)', $md$**Identification:** Probable group, exact cultivar not determined · **Inspection:** 22.11.2026

### What this plant is
A flowering succulent with fleshy, toothed leaves. After flowering in summer it may shed some of its old leaves.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Very bright windowsill. Avoid direct hot air above the radiator. |
| Observations | A large, branching kalanchoe that flowered profusely in summer. By autumn there are old yellowed and dry leaves, but plenty of healthy green foliage. |
| Soil and drainage | Dry down to 5–6 cm. There is an inner pot. |
| Assessment / risks | Many sturdy green rosettes. Old yellow and dry leaves do not necessarily mean disease. In the stream of radiator air, drying out gets worse. |

### Already done
Most of the completely dry leaves were removed. The pot was pushed further towards the glass so that the trailing branches catch less of the rising air from the radiator.

### Recommended improvements
Keep the spot further in by the window. Check the full depth of the soil, do not water weekly out of habit. In spring, overly long stems can be shortened.

**Repotting:** Not required

### Care updates
- 23.11.2026: watered as recommended, volume not reported. Soil at the inspection on 22.11: dry down to 5–6 cm. Moisture after watering was not measured.
- 05.12.2026: next check (inspection), not a mandatory watering.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 18–26 °C, in winter usually 14–21 °C, frost-free. |
| Air humidity | 30–55%, misting is not needed. |
| Light | Very bright windowsill, not above streams of hot air. |
| Soil / container | Succulent soil with a mineral loosening additive, pot with drainage holes. |

### Watering frequency by season
*The number of days is a typical guide between waterings for a healthy plant, not a fixed schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | During growth, 10–18 days after the soil has dried out completely |
| Summer (June–August) | 7–14 days in hot weather, only once dried out |
| Autumn (September–November) | 14–25 days, depending on dryness |
| Winter (December–February) | 20–35+ days in cool conditions. Go by the root ball |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | The large kalanchoe was dry down to 5–6 cm, but it is important to make sure the lower part has dried out completely too. In winter, check every 7–10 days. |
| Method | Take out the inner plastic pot, pour slowly along the rim and avoid getting water between the fleshy leaves. |
| Amount / water | For the inner pot of ~16–18 cm, a guide of 150–250 ml, if needed up to ~300 ml until a little water drains out. Water at 19–23 °C. |
| After watering | Let it drain for 15–20 minutes and pour away the excess. Water again only after the soil has noticeably dried out again (often 2–3 weeks in winter). |

### Check after care
The condition of the young rosettes and shoots, and complete drying of the root ball before the next watering.

Next scheduled check according to the previous calendar: 05.12.2026. Water only according to condition.$md$),
('db2c9185-0e17-502f-8b32-934793e9811f', 'DE', 'Flammendes Käthchen (groß)', $md$**Bestimmung:** Wahrscheinliche Gruppe, genaue Sorte nicht bestimmt · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Blühende Sukkulente mit fleischigen, gezähnten Blättern. Nach der Sommerblüte kann sie einen Teil der alten Blätter abwerfen.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Sehr heller Fensterplatz. Direkte heiße Luft über dem Heizkörper meiden. |
| Beobachtungen | Großes, verzweigtes Kalanchoe, hat im Sommer üppig geblüht. Zum Herbst hin gibt es alte, vergilbte und trockene Blätter, aber viel gesundes Grün. |
| Erde und Drainage | Bis 5–6 cm trocken. Ein Innentopf ist vorhanden. |
| Bewertung / Risiken | Viele kräftige grüne Rosetten. Alte gelbe und trockene Blätter bedeuten nicht unbedingt eine Krankheit. Im Luftstrom des Heizkörpers nimmt das Austrocknen zu. |

### Bereits erledigt
Die meisten vollständig trockenen Blätter wurden entfernt. Der Topf wurde näher an die Scheibe gerückt, damit die überhängenden Triebe weniger in den aufsteigenden Luftstrom des Heizkörpers geraten.

### Empfohlene Verbesserungen
Den Platz tiefer am Fenster beibehalten. Die gesamte Erdschicht prüfen, nicht aus Gewohnheit wöchentlich gießen. Im Frühjahr können zu lange Triebe eingekürzt werden.

**Umtopfen:** Nicht zwingend nötig

### Pflege-Updates
- 23.11.2026: Nach Empfehlung gegossen, Menge nicht angegeben. Erde bei der Inspektion am 22.11: bis 5–6 cm trocken. Die Feuchte nach dem Gießen wurde nicht gemessen.
- 05.12.2026: Nächste Kontrolle, kein Pflichtgießen.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | 18–26 °C, im Winter meist 14–21 °C, frostfrei. |
| Luftfeuchtigkeit | 30–55%, Besprühen ist nicht nötig. |
| Licht | Sehr heller Fensterplatz, nicht über warmen Luftströmen. |
| Erde / Gefäß | Sukkulentenerde mit mineralischem Auflockerungsmaterial, Topf mit Abzugslöchern. |

### Gießhäufigkeit nach Jahreszeit
*Die Anzahl der Tage ist ein typischer Richtwert zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Zeitplan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | Im Wachstum 10–18 Tage nach vollständigem Abtrocknen |
| Sommer (Juni–August) | 7–14 Tage bei Hitze, nur nach dem Abtrocknen |
| Herbst (September–November) | 14–25 Tage, je nach Trockenheit |
| Winter (Dezember–Februar) | 20–35+ Tage bei kühlem Stand. Nach dem Wurzelballen richten |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Beim großen Kalanchoe war die Erde bis 5–6 cm trocken, wichtig ist aber, dass auch der untere Teil vollständig abgetrocknet ist. Im Winter alle 7–10 Tage kontrollieren. |
| Methode | Den inneren Kunststofftopf herausnehmen, langsam am Rand entlang gießen und kein Wasser zwischen die fleischigen Blätter laufen lassen. |
| Menge / Wasser | Für den Innentopf von ~16–18 cm Richtwert 150–250 ml, bei Bedarf bis ~300 ml, bis etwas Wasser abläuft. Wasser mit 19–23 °C. |
| Nach dem Gießen | 15–20 Minuten abtropfen lassen und den Rest ausgießen. Erst wieder gießen, wenn die Erde erneut deutlich abgetrocknet ist (im Winter oft 2–3 Wochen). |

### Kontrolle nach der Pflege
Zustand der jungen Rosetten und Triebe, vollständiges Austrocknen des Wurzelballens vor dem nächsten Gießen.

Nächste geplante Kontrolle laut bisherigem Kalender: 05.12.2026. Gießen nur je nach Zustand.$md$),
('db2c9185-0e17-502f-8b32-934793e9811f', 'RU', 'Каланхоэ крупное', $md$**Идентификация:** Вероятная группа, точный сорт не установлен · **Осмотр:** 22.11.2026

### Что это за растение
Цветущий суккулент с мясистыми зубчатыми листьями. После летнего цветения может сбрасывать часть старых листьев.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Очень светлый подоконник. Избегать прямого горячего воздуха над батареей. |
| Наблюдения | Большое ветвистое каланхоэ, обильно цвело летом. К осени есть старые пожелтевшие и сухие листья, но много здоровой зелени. |
| Грунт и дренаж | Сухо до 5–6 см. Есть внутренний горшок. |
| Оценка / риски | Много крепких зелёных розеток. Старые жёлтые и сухие листья не обязательно болезнь. Под радиаторной струёй усиливается подсыхание. |

### Что уже сделано
Большинство полностью сухих листьев удалено. Горшок придвинут глубже к стеклу, чтобы свисающие ветви меньше попадали в восходящий поток радиатора.

### Что рекомендуется улучшить
Сохранять место глубже у окна. Проверять всю толщину грунта, не поливать по привычке еженедельно. Весной можно укоротить чрезмерно длинные стебли.

**Пересадка:** Нет обязательной

### Обновления ухода
- 23.11.2026: полито по рекомендациям, объём не сообщён. Состояние грунта на осмотре 22.11: сухо до 5–6 см. Влажность после полива не измерялась.
- 05.12.2026: следующая проверка (контроль), не обязательный полив.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | 18–26 °C, зимой обычно 14–21 °C, без заморозков. |
| Влажность воздуха | 30–55%, опрыскивание не нужно. |
| Освещение | Очень светлый подоконник, не над потоками горячего воздуха. |
| Грунт / ёмкость | Грунт для суккулентов с минеральным разрыхлителем и отверстиями. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | При росте 10–18 дней после полной просушки |
| Лето (июнь–август) | 7–14 дней в жару, только после просыхания |
| Осень (сентябрь–ноябрь) | 14–25 дней по сухости |
| Зима (декабрь–февраль) | 20–35+ дней в прохладе. Ориентироваться на ком |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | У крупного каланхоэ было сухо до 5–6 см, но важно убедиться в полном просыхании и нижней части. Зимой проверять каждые 7–10 дней. |
| Способ | Достать внутренний пластиковый горшок, медленно лить вдоль края, избегать попадания воды между мясистыми листьями. |
| Количество / вода | Для внутреннего горшка ~16–18 см ориентир 150–250 мл, при необходимости до ~300 мл до слабого стока. Вода 19–23 °C. |
| После полива | Стечь 15–20 минут и вылить остатки. Следующий полив — только после нового заметного просыхания (часто 2–3 недели зимой). |

### Контроль после ухода
Состояние молодых розеток и побегов, полное высыхание земляного кома перед новым поливом.

Ближайшая плановая проверка по прежнему календарю: 05.12.2026. Полив только по состоянию.$md$),
('f8b7a552-97ae-5cbf-8eba-2f56d5f2794f', 'EN', 'Flaming Katy (small)', $md$**Identification:** Probable group, judging by the rosettes · **Inspection:** 22.11.2026

### What this plant is
A succulent kalanchoe with stretched old stems: the leaves remain mainly at the tips, which is often linked to ageing and a lack of light.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | A bright windowsill matters more than the darker desk. Make sure the leaves do not touch the very cold glass in winter. |
| Observations | A small kalanchoe on two long, bare, curved stems. Living rosettes remain at the tips. The soil is very dry. |
| Soil and drainage | Very dry. There is an inner pot. |
| Assessment / risks | Living green rosettes and very dry soil. The stems are bare but do not yet look unviable. |

### Already done
Dry leaves were removed, the pot was moved further to the left and turned. The leaves are now closer to the window, ~5–6 cm from the glass, away from the radiator's air stream.

### Recommended improvements
Once the whole root ball has been checked and found dry, water it and let it drain fully. In spring, cut and root tip cuttings to rejuvenate the plant. Do not cut back hard in winter without need.

**Repotting:** Assess later

### Care updates
- 23.11.2026: watered as recommended, volume not reported. Soil at the inspection on 22.11: very dry. Moisture after watering was not measured.
- 30.11.2026: next check (inspection), not a mandatory watering.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 18–26 °C, in winter 14–21 °C. |
| Air humidity | 30–55%, do not mist. |
| Light | Very bright window. A pot 5–6 cm from the glass is acceptable if the leaves do not touch the cold surface in winter. |
| Soil / container | Mineral, free-draining succulent mix. Drainage holes and a small pot. |

### Watering frequency by season
*The number of days is a typical guide between waterings for a healthy plant, not a fixed schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 12–20 days after the root ball has dried |
| Summer (June–August) | 8–15 days, depending on dryness |
| Autumn (September–November) | 15–25 days, depending on dryness |
| Winter (December–February) | 20–40+ days in a cool room |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | The soil was very dry: after rechecking the full depth, it can be watered on the next suitable day. Then wait until it has dried out completely, checking once every 7–10 days. |
| Method | Lift the small inner pot out of the cachepot and water along the side in small portions without wetting the rosettes at the branch tips. |
| Amount / water | Pot ~7–10 cm: start with 50–70 ml, a guide of 70–120 ml until a little water drains out. Water at 19–23 °C. |
| After watering | Pour off the water after 10–15 minutes. Do not try to make up for the long bare branches with frequent watering. In spring, rejuvenation from cuttings is possible. |

### Check after care
Turgor of the rosettes, new growing points. In spring, consider rejuvenating the plant from cuttings.

Next scheduled check according to the previous calendar: 30.11.2026. Water only according to condition.$md$),
('f8b7a552-97ae-5cbf-8eba-2f56d5f2794f', 'DE', 'Flammendes Käthchen (klein)', $md$**Bestimmung:** Wahrscheinliche Gruppe, nach den Rosetten beurteilt · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Sukkulentes Kalanchoe mit vergeilten alten Trieben: Die Blätter sitzen hauptsächlich an den Triebspitzen, was oft mit Alterung und Lichtmangel zusammenhängt.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Ein heller Fensterplatz ist wichtiger als der dunklere Schreibtisch. Darauf achten, dass die Blätter im Winter nicht die sehr kalte Scheibe berühren. |
| Beobachtungen | Kleines Kalanchoe auf zwei langen, kahlen, gebogenen Stämmchen. An den Spitzen sind lebende Rosetten erhalten. Die Erde ist sehr trocken. |
| Erde und Drainage | Sehr trocken. Ein Innentopf ist vorhanden. |
| Bewertung / Risiken | Lebende grüne Rosetten und sehr trockene Erde. Die Triebe sind kahl, wirken aber noch nicht lebensunfähig. |

### Bereits erledigt
Trockene Blätter wurden entfernt, der Topf wurde weiter nach links gestellt und gedreht. Die Blätter sind jetzt näher am Fenster, ~5–6 cm von der Scheibe entfernt, weg vom Luftstrom des Heizkörpers.

### Empfohlene Verbesserungen
Wenn der gesamte Wurzelballen nachweislich trocken ist, gießen und vollständig ablaufen lassen. Im Frühjahr Kopfstecklinge schneiden und bewurzeln, um die Pflanze zu verjüngen. Im Winter ohne Not keinen starken Rückschnitt machen.

**Umtopfen:** Später beurteilen

### Pflege-Updates
- 23.11.2026: Nach Empfehlung gegossen, Menge nicht angegeben. Erde bei der Inspektion am 22.11: sehr trocken. Die Feuchte nach dem Gießen wurde nicht gemessen.
- 30.11.2026: Nächste Kontrolle, kein Pflichtgießen.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | 18–26 °C, im Winter 14–21 °C. |
| Luftfeuchtigkeit | 30–55%, nicht besprühen. |
| Licht | Sehr helles Fenster. Ein Abstand des Topfs von 5–6 cm zur Scheibe ist in Ordnung, wenn die Blätter im Winter die kalte Fläche nicht berühren. |
| Erde / Gefäß | Mineralische, lockere Sukkulentenmischung. Abzugslöcher und ein kleiner Topf. |

### Gießhäufigkeit nach Jahreszeit
*Die Anzahl der Tage ist ein typischer Richtwert zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Zeitplan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 12–20 Tage, nachdem der Wurzelballen trocken ist |
| Sommer (Juni–August) | 8–15 Tage, je nach Trockenheit |
| Herbst (September–November) | 15–25 Tage, je nach Trockenheit |
| Winter (Dezember–Februar) | 20–40+ Tage in einem kühlen Raum |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Die Erde war sehr trocken: Nach erneuter Kontrolle der gesamten Tiefe kann am nächsten passenden Tag gegossen werden. Danach bis zum vollständigen Abtrocknen warten, Kontrolle alle 7–10 Tage. |
| Methode | Den kleinen Innentopf aus dem Übertopf nehmen und in kleinen Portionen an der Topfwand entlang gießen, ohne die Rosetten an den Triebspitzen zu benetzen. |
| Menge / Wasser | Topf ~7–10 cm: mit 50–70 ml beginnen, Richtwert 70–120 ml, bis etwas Wasser abläuft. Wasser mit 19–23 °C. |
| Nach dem Gießen | Nach 10–15 Minuten das Wasser abgießen. Die langen kahlen Triebe nicht durch häufiges Gießen ausgleichen wollen. Im Frühjahr ist eine Verjüngung über Stecklinge möglich. |

### Kontrolle nach der Pflege
Turgor der Rosetten, neue Wachstumspunkte. Im Frühjahr an eine Verjüngung über Stecklinge denken.

Nächste geplante Kontrolle laut bisherigem Kalender: 30.11.2026. Gießen nur je nach Zustand.$md$),
('f8b7a552-97ae-5cbf-8eba-2f56d5f2794f', 'RU', 'Каланхоэ малое', $md$**Идентификация:** Вероятная группа по розеткам · **Осмотр:** 22.11.2026

### Что это за растение
Суккулентное каланхоэ с вытянувшимися старыми стеблями: листья остались главным образом на концах, что часто связано со старением и недостатком света.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Светлый подоконник важнее более тёмного рабочего стола. Следить, чтобы листья зимой не касались очень холодного стекла. |
| Наблюдения | Маленькое каланхоэ на двух длинных оголённых изогнутых стволах. Живые розетки сохранились на концах. Земля очень сухая. |
| Грунт и дренаж | Очень сухо. Есть внутренний горшок. |
| Оценка / риски | Живые зелёные розетки и очень сухая почва. Стебли оголены, но пока не выглядят нежизнеспособными. |

### Что уже сделано
Удалены сухие листья, горшок переставлен левее и развернут. Листья теперь ближе к окну, ~5–6 см от стекла, вдали от потока батареи.

### Что рекомендуется улучшить
При проверенно сухом всём коме полить с полным сливом. Весной нарезать и укоренить верхушечные черенки для омоложения. Зимой не резать резко без нужды.

**Пересадка:** Оценить позднее

### Обновления ухода
- 23.11.2026: полито по рекомендациям, объём не сообщён. Состояние грунта на осмотре 22.11: очень сухо. Влажность после полива не измерялась.
- 30.11.2026: следующая проверка (контроль), не обязательный полив.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | 18–26 °C, зимой 14–21 °C. |
| Влажность воздуха | 30–55%, не опрыскивать. |
| Освещение | Очень светлое окно. Горшок 5–6 см от стекла допустим, если зимой листья не касаются холодной поверхности. |
| Грунт / ёмкость | Минерально-рыхлая смесь для суккулентов. Отверстия и небольшой горшок. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 12–20 дней после сухого кома |
| Лето (июнь–август) | 8–15 дней по сухости |
| Осень (сентябрь–ноябрь) | 15–25 дней по сухости |
| Зима (декабрь–февраль) | 20–40+ дней в прохладной комнате |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | Земля была очень сухой: после повторной проверки всей глубины можно полить в ближайший подходящий день. Потом ждать полной просушки, проверка раз в 7–10 дней. |
| Способ | Извлечь небольшой внутренний горшочек из кашпо, полить по стенке малыми порциями, не смачивая розетки на концах ветвей. |
| Количество / вода | Горшочек ~7–10 см: начать с 50–70 мл, ориентир 70–120 мл до небольшого стока. Вода 19–23 °C. |
| После полива | Через 10–15 минут слить воду. Не компенсировать длинные оголённые ветви частым поливом. Весной возможно омоложение черенками. |

### Контроль после ухода
Тургор розеток, новые точки роста. Весной подумать об омоложении черенками.

Ближайшая плановая проверка по прежнему календарю: 30.11.2026. Полив только по состоянию.$md$),
('2b3ee159-261a-54e1-819c-2dd266bd8cfc', 'EN', 'Phalaenopsis orchid (dark leaves)', $md$**Identification:** Phalaenopsis hybrid. Group clear, cultivar unknown · **Inspection:** 22.11.2026

### What this plant is
A Phalaenopsis with dark foliage. A dry flower spike that has finished flowering can be removed completely. The colour of the roots depends on moisture and light.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Living room, windowsill. Protect from cold coming off the glass and from overheating by the radiator. |
| Observations | Phalaenopsis with dark green/reddish leaves. Flowering has already finished. The old, completely dried flower spike has been cut off. |
| Soil and drainage | Green, moist roots in the pot. There is a transparent/translucent pot. |
| Assessment / risks | After the dry flower spike was cut off, the plant shows no obvious urgent problem. Green, moist inner roots are reason enough to postpone watering. |

### Already done
The pot was lifted out and held against the light: the roots inside are green and residual moisture is visible. Watering was therefore postponed.

### Recommended improvements
Do not water just because a week has passed. Watch the colour of the inner roots and the moist bark. In spring, check for new root growth.

**Repotting:** Not required

### Care updates
- 17.11.2026: last actual watering (according to the photo and observations sheet).
- 01.12.2026: moisture check — the substrate was still moist, watering skipped. Recheck in a few days, not on a fixed schedule.
- 05.12.2026: recheck the moisture.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 20–27 °C in summer, 18–23 °C in winter. |
| Air humidity | 45–65%, with ventilation but no cold draught. |
| Light | Bright diffused light on the windowsill. The leaves must not touch the glass. |
| Soil / container | Bark/Phalaenopsis mix. An inner pot with holes. |

### Watering frequency by season
*The number of days is a typical guide between waterings for a healthy plant, not a fixed schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 7–11 days. Check every 4–5 days |
| Summer (June–August) | 5–9 days. Check every 3–4 days |
| Autumn (September–November) | 8–13 days. Check every 4–6 days |
| Winter (December–February) | 10–18 days. Check every 6–8 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | On 22.11 the roots in the pot were still green and moist. Check on 29–30.11. If they are still green or the bark is damp, wait another 4–7 days. |
| Method | Only when the bark is almost dry and the inner roots are silvery, lift out the transparent pot and water through the bark, or soak it to 1/2–2/3 of its height for 5–8 minutes. |
| Amount / water | For a pot of ~12–14 cm, a guide of 150–250 ml when watering through. When soaking, the water level is what matters. Water at 22–25 °C, soft. |
| After watering | After 15–20 minutes of draining, put it back into the cachepot. Do not wet the growing point, do not soak the roots because of their length and do not water because of the dry old flower spike. |

### Check after care
Change in root colour and drying of the bark. A new leaf or flower spike. Do not water by the calendar while the roots are moist and green.

Next scheduled check according to the previous calendar: 30.11.2026. Water only according to condition.$md$),
('2b3ee159-261a-54e1-819c-2dd266bd8cfc', 'DE', 'Schmetterlingsorchidee (dunkle Blätter)', $md$**Bestimmung:** Phalaenopsis-Hybride. Gruppe klar, Sorte unbekannt · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Phalaenopsis mit dunklem Laub. Ein abgeblühter, trockener Blütenstiel kann vollständig entfernt werden. Die Farbe der Wurzeln hängt von Feuchtigkeit und Licht ab.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Wohnzimmer, Fensterbank. Kälte von der Scheibe und Überhitzung durch den Heizkörper vermeiden. |
| Beobachtungen | Phalaenopsis mit dunkelgrünen/rötlichen Blättern. Die Blüte ist bereits vorbei. Der alte, vollständig vertrocknete Blütenstiel wurde abgeschnitten. |
| Erde und Drainage | Grüne, feuchte Wurzeln im Topf. Ein durchsichtiger/durchscheinender Topf ist vorhanden. |
| Bewertung / Risiken | Nach dem Abschneiden des trockenen Blütenstiels zeigt die Pflanze kein offensichtliches dringendes Problem. Grüne, feuchte Innenwurzeln sind Grund genug, das Gießen aufzuschieben. |

### Bereits erledigt
Der Topf wurde herausgenommen und gegen das Licht gehalten: Die Wurzeln innen sind grün, Restfeuchte ist sichtbar. Deshalb wurde das Gießen aufgeschoben.

### Empfohlene Verbesserungen
Nicht gießen, nur weil eine Woche vergangen ist. Auf die Farbe der inneren Wurzeln und die feuchte Rinde achten. Im Frühjahr das Wachstum neuer Wurzeln prüfen.

**Umtopfen:** Nicht erforderlich

### Pflege-Updates
- 17.11.2026: Tatsächlich letztes Gießen (laut Blatt „Fotos und Beobachtungen“).
- 01.12.2026: Feuchtekontrolle — das Substrat war noch feucht, das Gießen wurde ausgelassen. Erneute Kontrolle in einigen Tagen, nicht nach festem Zeitplan.
- 05.12.2026: Feuchte erneut prüfen.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Im Sommer 20–27 °C, im Winter 18–23 °C. |
| Luftfeuchtigkeit | 45–65%, lüften ohne kalten Luftzug. |
| Licht | Helles, indirektes Licht auf der Fensterbank. Die Scheibe nicht berühren. |
| Erde / Gefäß | Rinde/Phalaenopsis-Substrat. Innentopf mit Löchern. |

### Gießhäufigkeit nach Jahreszeit
*Die Anzahl der Tage ist ein typischer Richtwert zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Zeitplan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 7–11 Tage. Alle 4–5 Tage kontrollieren |
| Sommer (Juni–August) | 5–9 Tage. Alle 3–4 Tage kontrollieren |
| Herbst (September–November) | 8–13 Tage. Alle 4–6 Tage kontrollieren |
| Winter (Dezember–Februar) | 10–18 Tage. Alle 6–8 Tage kontrollieren |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Am 22.11 waren die Wurzeln im Topf noch grün und feucht. Am 29–30.11 kontrollieren. Sind sie dann noch grün oder ist die Rinde feucht, weitere 4–7 Tage warten. |
| Methode | Nur bei fast trockener Rinde und silbrigen Innenwurzeln den durchsichtigen Topf herausnehmen und durch die Rinde gießen oder 5–8 Minuten lang bis zu 1/2–2/3 der Topfhöhe ins Tauchbad stellen. |
| Menge / Wasser | Für einen Topf von ~12–14 cm beim Durchgießen Richtwert 150–250 ml. Beim Tauchbad kommt es auf den Wasserstand an. Wasser mit 22–25 °C, weich. |
| Nach dem Gießen | Nach 15–20 Minuten Abtropfen zurück in den Übertopf stellen. Den Vegetationspunkt nicht benetzen, die Wurzeln nicht wegen ihrer Länge einweichen und nicht wegen des trockenen alten Blütenstiels gießen. |

### Kontrolle nach der Pflege
Farbveränderung der Wurzeln und Abtrocknen der Rinde. Ein neues Blatt oder ein neuer Blütenstiel. Bei feuchten grünen Wurzeln nicht nach Kalender gießen.

Nächste geplante Kontrolle laut bisherigem Kalender: 30.11.2026. Gießen nur je nach Zustand.$md$),
('2b3ee159-261a-54e1-819c-2dd266bd8cfc', 'RU', 'Орхидея фаленопсис (тёмные листья)', $md$**Идентификация:** Гибрид Phalaenopsis. Группа ясна, сорт неизвестен · **Осмотр:** 22.11.2026

### Что это за растение
Фаленопсис с тёмной листвой. Завершивший цветение сухой цветонос можно полностью удалять. Цвет корней зависит от влажности и освещения.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Зал, подоконник. Не допускать холода от стекла и перегрева от батареи. |
| Наблюдения | Фаленопсис с тёмно-зелёными/красноватыми листьями. Цветение уже завершилось. Срезан старый полностью высохший цветонос. |
| Грунт и дренаж | В горшке зелёные влажные корни. Есть прозрачный/полупрозрачный горшок. |
| Оценка / риски | После срезки сухого цветоноса растение без явной срочной проблемы. Зелёные влажные внутренние корни — достаточная причина отложить полив. |

### Что уже сделано
Горшок вынут для осмотра на свет: корни внутри зелёные, заметна остаточная влажность. Поэтому полив отложен.

### Что рекомендуется улучшить
Не поливать только потому, что прошла неделя. Следить за цветом внутренних корней и влажной корой. Весной проверить рост новых корней.

**Пересадка:** Не требуется

### Обновления ухода
- 17.11.2026: фактический последний полив (по листу «Фото и наблюдения»).
- 01.12.2026: проверка влажности — субстрат ещё влажный, полив пропущен. Повторная проверка через несколько дней, не по фиксированному графику.
- 05.12.2026: перепроверить влажность.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Летом 20–27 °C, зимой 18–23 °C. |
| Влажность воздуха | 45–65%, с проветриванием без холодного потока. |
| Освещение | Яркий рассеянный свет на подоконнике. Не касаться стекла. |
| Грунт / ёмкость | Кора/смесь для фаленопсиса. Отверстный внутренний горшок. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 7–11 дней. Проверять раз в 4–5 дней |
| Лето (июнь–август) | 5–9 дней. Проверять каждые 3–4 дня |
| Осень (сентябрь–ноябрь) | 8–13 дней. Проверять каждые 4–6 дней |
| Зима (декабрь–февраль) | 10–18 дней. Проверять каждые 6–8 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | 22.11 корни в горшке оставались зелёными и влажными. Проверить 29–30.11. Если они всё ещё зелёные или кора сырая — ждать ещё 4–7 дней. |
| Способ | Только при почти сухой коре и серебристых внутренних корнях вынуть прозрачный горшок и пролить через кору либо погрузить на 1/2–2/3 высоты 5–8 минут. |
| Количество / вода | Для горшка ~12–14 см при проливе ориентир 150–250 мл. При погружении важен уровень воды. Вода 22–25 °C, мягкая. |
| После полива | После 15–20 минут стекания вернуть в кашпо. Не мочить точку роста, не замачивать корни ради их длины и не поливать из-за сухого старого цветоноса. |

### Контроль после ухода
Изменение цвета корней и высыхание коры. Новый лист или цветонос. Не поливать по календарю при влажных зелёных корнях.

Ближайшая плановая проверка по прежнему календарю: 30.11.2026. Полив только по состоянию.$md$),
('8a42cd3c-b6f2-5c7e-a964-1380a457930c', 'EN', 'Phalaenopsis orchid (many roots)', $md$**Identification:** Phalaenopsis hybrid. Group clear, cultivar unknown · **Inspection:** 22.11.2026

### What this plant is
An epiphytic orchid with many long aerial roots. Silvery outer roots do not by themselves mean that the inside of the pot is dry.

### State at the last inspection
| Item | Details |
| --- | --- |
| Location | Living room, by the window to the right of No. 21 and to the left of No. 1, on the windowsill above the radiator. |
| Observations | Phalaenopsis with a large number of long aerial roots. The leaves are green overall, one has turned yellow. Some of the outer roots look dry. |
| Soil and drainage | Moisture is still visible inside. There is an inner pot. |
| Assessment / risks | One old leaf is yellowing, but most are green. It is still moist inside the pot. Many aerial roots are not a sign of disease. |

### Already done
Keep the firm aerial roots, even if their tips are silvery. Assess the dry old flower spikes before removing them. Moisture remained inside the pot.

### Recommended improvements
Do not cut off firm aerial roots. Dry, hollow ones can be assessed at a future repotting. Monitor how the lower leaf develops and the condition of the inner roots.

**Repotting:** Assess in spring 2027

### Care updates
- 17.11.2026: last actual watering (according to the photo and observations sheet).
- 01.12.2026: moisture check — the substrate was still moist, watering skipped. Recheck in a few days, not on a fixed schedule.
- 05.12.2026: recheck the moisture.$md$, $md$### Climate and light
| Item | Details |
| --- | --- |
| Temperature | 20–27 °C in summer, 18–23 °C in winter. |
| Air humidity | 45–65%, with air circulation. |
| Light | Bright diffused light. Protect from the cold glass. |
| Soil / container | Coarse bark, good drainage. Size the pot to the roots, not to the length of the aerial roots. |

### Watering frequency by season
*The number of days is a typical guide between waterings for a healthy plant, not a fixed schedule. The first check and seasonal deviations matter more than the calendar.*

| Season | Interval and checks |
| --- | --- |
| Spring (March–May) | 7–11 days. Check the roots every 4–5 days |
| Summer (June–August) | 5–9 days. Check after 3–4 days |
| Autumn (September–November) | 8–14 days. Check every 4–6 days |
| Winter (December–February) | 11–19 days. Check every 6–8 days |

### How to water this plant
| Item | Details |
| --- | --- |
| Condition / when | On 22.11 there was still moisture inside, so a check on 29–30.11 rather than a mandatory watering. The cue is almost dry bark and mostly silvery roots INSIDE the pot. |
| Method | Lift out the inner pot. Water through the bark or soak the lower part for 5–8 minutes. Leave the long aerial roots outside. |
| Amount / water | For a pot of ~12–15 cm, a guide of ~180–300 ml when watering through. For soaking, use 1/2–2/3 of the pot height. Water at 22–25 °C, soft. |
| After watering | Let it drain for 15–20 minutes and remove the water from the cachepot. A yellow leaf by itself is no reason to water. Keep an eye on the other leaves and the roots. |

### Check after care
Yellowing of the leaf and the general condition of the roots. Water only once the bark has dried out sufficiently.

Next scheduled check according to the previous calendar: 30.11.2026. Water only according to condition.$md$),
('8a42cd3c-b6f2-5c7e-a964-1380a457930c', 'DE', 'Schmetterlingsorchidee (viele Wurzeln)', $md$**Bestimmung:** Phalaenopsis-Hybride. Gruppe klar, Sorte unbekannt · **Inspektion:** 22.11.2026

### Was für eine Pflanze das ist
Epiphytische Orchidee mit vielen langen Luftwurzeln. Silbrige äußere Wurzeln bedeuten für sich allein nicht, dass es im Topf trocken ist.

### Zustand bei der letzten Inspektion
| Punkt | Beschreibung |
| --- | --- |
| Standort | Wohnzimmer, am Fenster rechts von Nr. 21 und links von Nr. 1, auf der Fensterbank über dem Heizkörper. |
| Beobachtungen | Phalaenopsis mit sehr vielen langen Luftwurzeln. Die Blätter sind insgesamt grün, eines ist vergilbt. Ein Teil der äußeren Wurzeln wirkt trocken. |
| Erde und Drainage | Innen ist noch Feuchtigkeit sichtbar. Ein Innentopf ist vorhanden. |
| Bewertung / Risiken | Ein altes Blatt vergilbt, aber der Großteil ist grün. Im Topf ist es noch feucht. Viele Luftwurzeln sind kein Krankheitszeichen. |

### Bereits erledigt
Feste Luftwurzeln erhalten, auch wenn die Spitzen silbrig sind. Trockene alte Blütenstiele vor dem Entfernen beurteilen. Im Topf war noch Feuchtigkeit.

### Empfohlene Verbesserungen
Feste Luftwurzeln nicht abschneiden. Trockene, hohle Wurzeln können beim nächsten Umtopfen beurteilt werden. Die Entwicklung des unteren Blatts und den Zustand der Innenwurzeln beobachten.

**Umtopfen:** Im Frühjahr 2027 beurteilen

### Pflege-Updates
- 17.11.2026: Tatsächlich letztes Gießen (laut Blatt „Fotos und Beobachtungen“).
- 01.12.2026: Feuchtekontrolle — das Substrat war noch feucht, das Gießen wurde ausgelassen. Erneute Kontrolle in einigen Tagen, nicht nach festem Zeitplan.
- 05.12.2026: Feuchte erneut prüfen.$md$, $md$### Klima und Licht
| Punkt | Beschreibung |
| --- | --- |
| Temperatur | Im Sommer 20–27 °C, im Winter 18–23 °C. |
| Luftfeuchtigkeit | 45–65%, mit Luftzirkulation. |
| Licht | Helles, indirektes Licht. Vor der kalten Scheibe schützen. |
| Erde / Gefäß | Grobe Rinde, guter Wasserabzug. Topfgröße nach den Wurzeln im Topf richten, nicht nach der Länge der Luftwurzeln. |

### Gießhäufigkeit nach Jahreszeit
*Die Anzahl der Tage ist ein typischer Richtwert zwischen zwei Wassergaben bei einer gesunden Pflanze, kein verbindlicher Zeitplan. Die erste Kontrolle und jahreszeitliche Abweichungen sind wichtiger als der Kalender.*

| Jahreszeit | Abstand und Kontrollen |
| --- | --- |
| Frühling (März–Mai) | 7–11 Tage. Wurzeln alle 4–5 Tage kontrollieren |
| Sommer (Juni–August) | 5–9 Tage. Nach 3–4 Tagen kontrollieren |
| Herbst (September–November) | 8–14 Tage. Alle 4–6 Tage kontrollieren |
| Winter (Dezember–Februar) | 11–19 Tage. Alle 6–8 Tage kontrollieren |

### So wird diese Pflanze gegossen
| Punkt | Beschreibung |
| --- | --- |
| Bedingung / wann | Am 22.11 war innen noch Feuchtigkeit, daher am 29–30.11 eine Kontrolle und kein Pflichtgießen. Maßgeblich sind fast trockene Rinde und überwiegend silbrige Wurzeln IM Topf. |
| Methode | Den Innentopf herausnehmen. Durch die Rinde gießen oder den unteren Teil 5–8 Minuten ins Tauchbad stellen. Die langen Luftwurzeln draußen lassen. |
| Menge / Wasser | Für einen Topf von ~12–15 cm Richtwert ~180–300 ml beim Durchgießen. Beim Tauchbad 1/2–2/3 der Topfhöhe eintauchen. Wasser mit 22–25 °C, weich. |
| Nach dem Gießen | 15–20 Minuten abtropfen lassen, Wasser aus dem Übertopf entfernen. Ein gelbes Blatt allein ist kein Grund zu gießen. Die anderen Blätter und die Wurzeln beobachten. |

### Kontrolle nach der Pflege
Vergilben des Blatts und allgemeiner Zustand der Wurzeln. Erst gießen, wenn die Rinde ausreichend abgetrocknet ist.

Nächste geplante Kontrolle laut bisherigem Kalender: 30.11.2026. Gießen nur je nach Zustand.$md$),
('8a42cd3c-b6f2-5c7e-a964-1380a457930c', 'RU', 'Орхидея фаленопсис (много корней)', $md$**Идентификация:** Гибрид Phalaenopsis. Группа ясна, сорт неизвестен · **Осмотр:** 22.11.2026

### Что это за растение
Эпифитная орхидея с множеством длинных воздушных корней. Серебристые наружные корни сами по себе не означают, что внутри горшка сухо.

### Состояние при последнем осмотре
| Пункт | Описание |
| --- | --- |
| Расположение | Зал, у окна правее №21 и левее №1, на подоконнике над батареей. |
| Наблюдения | Фаленопсис с большим количеством длинных воздушных корней. Листья в целом зелёные, один пожелтел. Часть наружных корней кажется сухой. |
| Грунт и дренаж | Внутри ещё заметна влага. Есть внутренний горшок. |
| Оценка / риски | Один старый лист желтеет, но большая часть зелёная. Внутри горшка ещё влажно. Множество воздушных корней — не признак болезни. |

### Что уже сделано
Сохранять плотные воздушные корни, даже если кончики серебристые. Сухие старые цветоносы оценить перед удалением. Внутри горшка оставалась влажность.

### Что рекомендуется улучшить
Не обрезать упругие воздушные корни. Сухие полые можно оценить при будущей пересадке. Проверить динамику нижнего листа и состояние внутренних корней.

**Пересадка:** Оценить весной 2027

### Обновления ухода
- 17.11.2026: фактический последний полив (по листу «Фото и наблюдения»).
- 01.12.2026: проверка влажности — субстрат ещё влажный, полив пропущен. Повторная проверка через несколько дней, не по фиксированному графику.
- 05.12.2026: перепроверить влажность.$md$, $md$### Климат и освещение
| Пункт | Описание |
| --- | --- |
| Температура | Летом 20–27 °C, зимой 18–23 °C. |
| Влажность воздуха | 45–65%, с циркуляцией воздуха. |
| Освещение | Яркий рассеянный свет. Защищать от холодного стекла. |
| Грунт / ёмкость | Крупная кора, хороший сток. Размер горшка по корням, не по длине воздушных корней. |

### Частота полива по времени года
*Число дней — типичный ориентир между поливами в здоровом состоянии, не обязательный график. Первая проверка и сезонные отклонения важнее календаря.*

| Сезон | Интервал и проверки |
| --- | --- |
| Весна (март–май) | 7–11 дней. Корни проверять раз в 4–5 дней |
| Лето (июнь–август) | 5–9 дней. Проверять через 3–4 дня |
| Осень (сентябрь–ноябрь) | 8–14 дней. Проверять раз в 4–6 дней |
| Зима (декабрь–февраль) | 11–19 дней. Проверять каждые 6–8 дней |

### Подробный полив именно этого растения
| Пункт | Описание |
| --- | --- |
| Условие / когда | 22.11 внутри ещё была влага, поэтому проверка 29–30.11, а не обязательный полив. Ориентир — почти сухая кора и преимущественно серебристые корни ВНУТРИ. |
| Способ | Вынуть внутренний горшок. Пролить по коре либо погрузить нижнюю часть на 5–8 минут. Длинные воздушные корни оставить снаружи. |
| Количество / вода | Для горшка ~12–15 см ориентир ~180–300 мл при проливе. Для погружения использовать 1/2–2/3 высоты горшка. Вода 22–25 °C, мягкая. |
| После полива | Стекание 15–20 минут, удалить воду из кашпо. Жёлтый лист сам по себе не повод поливать. Отслеживать другие листья и корни. |

### Контроль после ухода
Пожелтение листа и общее состояние корней. Поливать только после достаточного просыхания коры.

Ближайшая плановая проверка по прежнему календарю: 30.11.2026. Полив только по состоянию.$md$);

INSERT INTO plant_care_entry (id, plant_id, due_on, kind, done_on, created_at) VALUES
    ('7c4d50a3-7527-5d6c-95be-0b042dcb284a', 'f9e1b860-1f50-5290-a969-369a8d7f50ed', DATE '2026-11-23', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:01:40+00'),
    ('18d043dc-b9ce-568f-824e-f86e9a98803d', 'e4573086-0487-54b6-87bd-4e255e5cbd0e', DATE '2026-11-23', 'WATER', DATE '2026-11-23', TIMESTAMPTZ '2026-12-03 12:01:41+00'),
    ('5ef5691a-47b6-5358-b913-9412972efb25', '12f17b4c-7da6-5fea-a2f7-e150907bef66', DATE '2026-11-23', 'WATER', DATE '2026-11-23', TIMESTAMPTZ '2026-12-03 12:01:42+00'),
    ('9df9b669-df15-5eb3-a6d3-afb5631383c8', '44b51388-e1c3-5559-899d-01e86d9a6fe5', DATE '2026-11-23', 'SKIP', NULL, TIMESTAMPTZ '2026-12-03 12:01:43+00'),
    ('d4c9c253-568c-54c3-a8bf-85ea6cdf66c2', 'a9887e2d-5ffa-5c47-b167-4b67a5745ff0', DATE '2026-11-23', 'SKIP', NULL, TIMESTAMPTZ '2026-12-03 12:01:44+00'),
    ('8239522f-2561-5b9d-b119-9a8bc99a1fed', '930197fd-0a8d-5b47-b250-f4f834c0f2f7', DATE '2026-11-23', 'WATER', DATE '2026-11-23', TIMESTAMPTZ '2026-12-03 12:01:45+00'),
    ('fc1f644b-3650-56f4-b226-90ed37f01a24', 'acf7c439-fa4c-5d63-993a-2a71fc7f126e', DATE '2026-11-23', 'WATER', DATE '2026-11-23', TIMESTAMPTZ '2026-12-03 12:01:46+00'),
    ('d33b4567-860c-5729-b91d-600dfc56e1c4', 'd9385519-3c7f-5563-8daa-42a6c92161bb', DATE '2026-11-23', 'WATER', DATE '2026-11-23', TIMESTAMPTZ '2026-12-03 12:01:47+00'),
    ('e1c7f282-25c2-5481-906d-4e2784662244', '6023d9d5-0258-5389-bd14-66a0bf9bf431', DATE '2026-11-23', 'WATER', DATE '2026-11-23', TIMESTAMPTZ '2026-12-03 12:01:48+00'),
    ('6af4209c-38ff-588d-8865-c1ae08af4df4', 'a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', DATE '2026-11-23', 'SKIP', NULL, TIMESTAMPTZ '2026-12-03 12:01:49+00'),
    ('cb8bb1aa-0f11-5d15-bab1-9e7e3516515f', 'fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', DATE '2026-11-23', 'SKIP', NULL, TIMESTAMPTZ '2026-12-03 12:01:50+00'),
    ('07438c69-9ccd-54c0-8be3-03f454d87188', '45052e60-568b-5b0e-9a4c-7f94c515d355', DATE '2026-11-23', 'WATER', DATE '2026-11-23', TIMESTAMPTZ '2026-12-03 12:01:51+00'),
    ('a68a41db-058f-5237-a76d-5117509361bc', '8f840e95-45b5-5713-b306-e900ae01113e', DATE '2026-11-23', 'WATER', DATE '2026-11-23', TIMESTAMPTZ '2026-12-03 12:01:52+00'),
    ('8c8217be-0e1e-5330-bf06-e906ea872945', '6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', DATE '2026-11-23', 'SKIP', NULL, TIMESTAMPTZ '2026-12-03 12:01:53+00'),
    ('9a99fa0a-ab1e-5ce9-ace8-0e818d1e0794', '21502ac5-7484-5d67-b357-84fa26655d52', DATE '2026-11-23', 'WATER', DATE '2026-11-23', TIMESTAMPTZ '2026-12-03 12:01:54+00'),
    ('93c55dfb-2e2f-56ec-92b7-5c3e4bb824b3', '84fafe5f-36a8-5130-8559-9fe8322d02f3', DATE '2026-11-23', 'SKIP', NULL, TIMESTAMPTZ '2026-12-03 12:01:55+00'),
    ('91ee5a01-3c02-582a-996e-e196ca54dd29', '985c76ca-5574-595d-b9a6-f451f857865f', DATE '2026-11-23', 'WATER', DATE '2026-11-23', TIMESTAMPTZ '2026-12-03 12:01:56+00'),
    ('dfbaf55f-e32b-5068-9f97-01cfd95a7c4d', 'bfaab70a-a4e0-55fb-be13-29b014309375', DATE '2026-11-23', 'SKIP', NULL, TIMESTAMPTZ '2026-12-03 12:01:57+00'),
    ('54e32ed7-2bd1-595e-b797-75ab0010898c', 'db2c9185-0e17-502f-8b32-934793e9811f', DATE '2026-11-23', 'WATER', DATE '2026-11-23', TIMESTAMPTZ '2026-12-03 12:01:58+00'),
    ('cff49e8a-ce00-522e-a33e-7e16cc19bfca', 'f8b7a552-97ae-5cbf-8eba-2f56d5f2794f', DATE '2026-11-23', 'WATER', DATE '2026-11-23', TIMESTAMPTZ '2026-12-03 12:01:59+00'),
    ('40d041ae-253a-52b6-9591-130d181101bc', '2b3ee159-261a-54e1-819c-2dd266bd8cfc', DATE '2026-11-23', 'SKIP', NULL, TIMESTAMPTZ '2026-12-03 12:02:00+00'),
    ('be7d30cb-27b7-58d9-8f97-59fd36acb3fb', '8a42cd3c-b6f2-5c7e-a964-1380a457930c', DATE '2026-11-23', 'SKIP', NULL, TIMESTAMPTZ '2026-12-03 12:02:01+00'),
    ('e0c3624a-66bb-5606-8007-c40be910b6c2', 'fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', DATE '2026-11-26', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:02+00'),
    ('dc9e5a52-4771-55fb-a41c-d388be244c4b', 'd9385519-3c7f-5563-8daa-42a6c92161bb', DATE '2026-11-27', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:03+00'),
    ('c829b936-b0e2-5ff3-98e7-460bb5909aef', '8f840e95-45b5-5713-b306-e900ae01113e', DATE '2026-11-27', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:04+00'),
    ('f9e88e8b-40a2-5ffe-a990-2a9a4e8248ca', '6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', DATE '2026-11-27', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:05+00'),
    ('b1891c1b-0376-51c8-9a12-ee74e753e530', '12f17b4c-7da6-5fea-a2f7-e150907bef66', DATE '2026-11-28', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:06+00'),
    ('5b8faca0-d63d-5077-8841-986d0c0982f1', '44b51388-e1c3-5559-899d-01e86d9a6fe5', DATE '2026-11-28', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:07+00'),
    ('1d6bf736-bca9-5d43-a86f-37fddffd3f05', 'a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', DATE '2026-11-28', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:08+00'),
    ('538dc85c-2023-5a03-a518-a5522c0f4e43', 'f9e1b860-1f50-5290-a969-369a8d7f50ed', DATE '2026-11-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:09+00'),
    ('79ac3f39-d66c-5544-83f8-df31d9542933', 'e4573086-0487-54b6-87bd-4e255e5cbd0e', DATE '2026-11-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:10+00'),
    ('f1db8faf-3c39-5bf5-abff-1bd3c8455b0e', 'a9887e2d-5ffa-5c47-b167-4b67a5745ff0', DATE '2026-11-30', 'VISUAL', NULL, TIMESTAMPTZ '2026-12-03 12:02:11+00'),
    ('c221abdc-6448-5e1c-ad05-9bbb4a8381b4', '930197fd-0a8d-5b47-b250-f4f834c0f2f7', DATE '2026-11-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:12+00'),
    ('8159b961-350e-59f7-8bb2-ac87d61481de', 'acf7c439-fa4c-5d63-993a-2a71fc7f126e', DATE '2026-11-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:13+00'),
    ('e4583298-fd72-5f6f-b6c9-0fa31ca6867b', '6023d9d5-0258-5389-bd14-66a0bf9bf431', DATE '2026-11-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:14+00'),
    ('5e712d95-a99b-5136-87ea-401c3f8d2322', '45052e60-568b-5b0e-9a4c-7f94c515d355', DATE '2026-11-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:15+00'),
    ('853a24ac-7010-5104-981f-d898ed81a260', '21502ac5-7484-5d67-b357-84fa26655d52', DATE '2026-11-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:16+00'),
    ('8ca59700-6f12-53b4-b2d4-3540a3216bed', '985c76ca-5574-595d-b9a6-f451f857865f', DATE '2026-11-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:17+00'),
    ('02559dc2-9221-52d7-8aa9-645bf7f6320f', 'f8b7a552-97ae-5cbf-8eba-2f56d5f2794f', DATE '2026-11-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:18+00'),
    ('c71610e8-2869-5c26-bd0a-c47606f1897e', '2b3ee159-261a-54e1-819c-2dd266bd8cfc', DATE '2026-11-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:19+00'),
    ('c7ecf81d-8741-5b2c-bcbc-c5ffb035f5d0', '8a42cd3c-b6f2-5c7e-a964-1380a457930c', DATE '2026-11-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:20+00'),
    ('e3755ffc-6097-5930-aac2-c9d41d50452b', 'f9e1b860-1f50-5290-a969-369a8d7f50ed', DATE '2026-12-01', 'CHECK', DATE '2026-12-01', TIMESTAMPTZ '2026-12-03 12:02:21+00'),
    ('c62f3bc8-4ece-5e1b-b93c-2dd628e42afa', '12f17b4c-7da6-5fea-a2f7-e150907bef66', DATE '2026-12-01', 'WATER', DATE '2026-12-01', TIMESTAMPTZ '2026-12-03 12:02:22+00'),
    ('cc519564-eed1-55ca-b725-691b23a7b25a', '44b51388-e1c3-5559-899d-01e86d9a6fe5', DATE '2026-12-01', 'WATER', DATE '2026-12-01', TIMESTAMPTZ '2026-12-03 12:02:23+00'),
    ('90fe8227-c09d-5d5d-a217-9d9021a4858d', 'acf7c439-fa4c-5d63-993a-2a71fc7f126e', DATE '2026-12-01', 'CHECK', DATE '2026-12-01', TIMESTAMPTZ '2026-12-03 12:02:24+00'),
    ('dea324a4-bc7b-54e7-902f-50360bc66b9e', 'd9385519-3c7f-5563-8daa-42a6c92161bb', DATE '2026-12-01', 'WATER', DATE '2026-12-01', TIMESTAMPTZ '2026-12-03 12:02:25+00'),
    ('819d5dbb-87c7-53bf-a5b2-7b0ba94a1908', 'a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', DATE '2026-12-01', 'WATER', DATE '2026-12-01', TIMESTAMPTZ '2026-12-03 12:02:26+00'),
    ('e0828a67-8121-5987-ae41-c4151e5265d1', 'fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', DATE '2026-12-01', 'CHECK', DATE '2026-12-01', TIMESTAMPTZ '2026-12-03 12:02:27+00'),
    ('e0cc0a11-c7cb-541f-89e4-86c7e9f0afed', '8f840e95-45b5-5713-b306-e900ae01113e', DATE '2026-12-01', 'WATER', DATE '2026-12-01', TIMESTAMPTZ '2026-12-03 12:02:28+00'),
    ('943c900b-cddd-5feb-8260-87c43a7a98bd', '6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', DATE '2026-12-01', 'WATER', DATE '2026-12-01', TIMESTAMPTZ '2026-12-03 12:02:29+00'),
    ('82cfd563-d7f3-5063-a2bc-7400b9c94a08', '2b3ee159-261a-54e1-819c-2dd266bd8cfc', DATE '2026-12-01', 'CHECK', DATE '2026-12-01', TIMESTAMPTZ '2026-12-03 12:02:30+00'),
    ('4aa441d3-7d8e-5887-aeaf-4af1878fde3e', '8a42cd3c-b6f2-5c7e-a964-1380a457930c', DATE '2026-12-01', 'CHECK', DATE '2026-12-01', TIMESTAMPTZ '2026-12-03 12:02:31+00'),
    ('04008afa-3e9e-5897-908e-c1e3eebfaecc', '12f17b4c-7da6-5fea-a2f7-e150907bef66', DATE '2026-12-03', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:32+00'),
    ('885467a0-02b5-5073-8a3d-e33a7ef7a4f3', 'd9385519-3c7f-5563-8daa-42a6c92161bb', DATE '2026-12-03', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:33+00'),
    ('29d9ff99-944a-559c-8343-d4cc9a86e7f5', 'fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', DATE '2026-12-04', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:34+00'),
    ('80e06cce-1aad-5569-828c-864f54204d14', 'bfaab70a-a4e0-55fb-be13-29b014309375', DATE '2026-12-04', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:35+00'),
    ('326477c6-0cee-55c2-bab5-a6f83d735e9d', 'f9e1b860-1f50-5290-a969-369a8d7f50ed', DATE '2026-12-05', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:36+00'),
    ('5b48671d-2579-53fe-93fb-7dba2644c4fc', '44b51388-e1c3-5559-899d-01e86d9a6fe5', DATE '2026-12-05', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:37+00'),
    ('598e7fda-5b3a-550b-8448-f2cbcf5915e4', 'acf7c439-fa4c-5d63-993a-2a71fc7f126e', DATE '2026-12-05', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:38+00'),
    ('688332ad-77d9-59b1-95b2-f6bf025ba938', 'a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', DATE '2026-12-05', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:39+00'),
    ('2b075c72-9685-5635-ab02-6eea34403294', '8f840e95-45b5-5713-b306-e900ae01113e', DATE '2026-12-05', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:40+00'),
    ('06b9bd88-6f60-5410-9166-2e15d5d64777', 'db2c9185-0e17-502f-8b32-934793e9811f', DATE '2026-12-05', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:41+00'),
    ('d096125c-ada6-5b6a-b2dc-c697eddf64d9', '2b3ee159-261a-54e1-819c-2dd266bd8cfc', DATE '2026-12-05', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:42+00'),
    ('1872042c-da1c-564f-8838-7f627e5ccb26', '8a42cd3c-b6f2-5c7e-a964-1380a457930c', DATE '2026-12-05', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:43+00'),
    ('5d8ebbe0-8e10-5ac5-9850-2f3e296537f3', 'd9385519-3c7f-5563-8daa-42a6c92161bb', DATE '2026-12-06', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:44+00'),
    ('41da4ef2-fbde-5509-9fdf-f98284db1a86', '6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', DATE '2026-12-06', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:45+00'),
    ('a8aa1520-41c1-58ed-9493-86481a986029', '84fafe5f-36a8-5130-8559-9fe8322d02f3', DATE '2026-12-06', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:46+00'),
    ('0119dd31-103f-5d47-8b8c-222cb10377ea', '2b3ee159-261a-54e1-819c-2dd266bd8cfc', DATE '2026-12-06', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:47+00'),
    ('31ffb341-132a-55d2-8aea-5de1eeef9590', '8a42cd3c-b6f2-5c7e-a964-1380a457930c', DATE '2026-12-06', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:48+00'),
    ('e9efab38-0b2a-5ef2-b663-c83ab4c3d426', 'f9e1b860-1f50-5290-a969-369a8d7f50ed', DATE '2026-12-07', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:49+00'),
    ('8442e6d8-a468-5334-b104-90f2f076d008', '930197fd-0a8d-5b47-b250-f4f834c0f2f7', DATE '2026-12-07', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:50+00'),
    ('88172ab0-a5c2-58a7-926d-494c29c165f0', 'acf7c439-fa4c-5d63-993a-2a71fc7f126e', DATE '2026-12-07', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:51+00'),
    ('985abcbb-9d99-52bf-88f0-a53d7566b64d', '6023d9d5-0258-5389-bd14-66a0bf9bf431', DATE '2026-12-07', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:52+00'),
    ('590e10fc-9d4c-5d42-a4f4-13845ed8f7d7', 'fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', DATE '2026-12-07', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:53+00'),
    ('59019cad-836e-510c-8f20-d648da883bef', '45052e60-568b-5b0e-9a4c-7f94c515d355', DATE '2026-12-07', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:54+00'),
    ('7139406d-72a6-57b8-abd2-fcb687917879', '21502ac5-7484-5d67-b357-84fa26655d52', DATE '2026-12-07', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:55+00'),
    ('304889f2-ef56-55c1-b3f3-fdb8e880fb52', '985c76ca-5574-595d-b9a6-f451f857865f', DATE '2026-12-07', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:56+00'),
    ('02971ffa-2db6-506c-8e00-9a98c3d1f082', 'f8b7a552-97ae-5cbf-8eba-2f56d5f2794f', DATE '2026-12-07', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:57+00'),
    ('2fb2825f-3ab7-55d4-a2fd-99522893778e', 'e4573086-0487-54b6-87bd-4e255e5cbd0e', DATE '2026-12-08', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:58+00'),
    ('3d50fa18-33b6-5617-a602-075c43dd8e3d', '12f17b4c-7da6-5fea-a2f7-e150907bef66', DATE '2026-12-09', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:02:59+00'),
    ('e46766d2-7768-5d51-af0e-0473bb95fcbe', 'a9887e2d-5ffa-5c47-b167-4b67a5745ff0', DATE '2026-12-09', 'VISUAL', NULL, TIMESTAMPTZ '2026-12-03 12:03:00+00'),
    ('7d7aa476-ee82-50b5-b810-03e8ec7427fe', '8f840e95-45b5-5713-b306-e900ae01113e', DATE '2026-12-09', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:01+00'),
    ('786029f5-0dd2-56f8-8c60-2406491585fe', 'd9385519-3c7f-5563-8daa-42a6c92161bb', DATE '2026-12-10', 'REPOT', NULL, TIMESTAMPTZ '2026-12-03 12:03:02+00'),
    ('60a485fb-5b70-50f6-b1b4-6a410a6e3b55', '44b51388-e1c3-5559-899d-01e86d9a6fe5', DATE '2026-12-11', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:03+00'),
    ('612d0498-d8e9-59ec-a983-830093a9baae', '6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', DATE '2026-12-11', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:04+00'),
    ('7962b115-329e-532d-a388-a41540dceb24', 'bfaab70a-a4e0-55fb-be13-29b014309375', DATE '2026-12-11', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:05+00'),
    ('5c49b695-979d-5728-accd-1d39081abc2c', 'a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', DATE '2026-12-12', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:06+00'),
    ('cb5be16a-f6df-5f2f-9067-4bd3a6e2aa44', 'db2c9185-0e17-502f-8b32-934793e9811f', DATE '2026-12-12', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:07+00'),
    ('f13b1016-4560-5981-b648-f6bfd6242603', '2b3ee159-261a-54e1-819c-2dd266bd8cfc', DATE '2026-12-13', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:08+00'),
    ('73d2706b-8d05-5fe8-ad89-a3ed5a8e24cb', '8a42cd3c-b6f2-5c7e-a964-1380a457930c', DATE '2026-12-13', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:09+00'),
    ('b583534b-a854-5a42-bad1-c60dd56c28a6', '930197fd-0a8d-5b47-b250-f4f834c0f2f7', DATE '2026-12-14', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:10+00'),
    ('e87a6145-00b9-5c6d-acd9-deea785c7ea2', 'acf7c439-fa4c-5d63-993a-2a71fc7f126e', DATE '2026-12-14', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:11+00'),
    ('2d33ec21-e580-54cc-a711-5596c2053bcc', 'd9385519-3c7f-5563-8daa-42a6c92161bb', DATE '2026-12-14', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:12+00'),
    ('781ca13b-3a44-54af-9031-e446156afcc3', '6023d9d5-0258-5389-bd14-66a0bf9bf431', DATE '2026-12-14', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:13+00'),
    ('a7f840f9-2e40-5f1e-afc0-b5fb754d8d29', 'fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', DATE '2026-12-14', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:14+00'),
    ('f05219b7-ef91-505a-8f0e-aa0a5a6f1d8e', '45052e60-568b-5b0e-9a4c-7f94c515d355', DATE '2026-12-14', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:15+00'),
    ('17971baf-aa04-5ab0-a613-10ac82459f45', '21502ac5-7484-5d67-b357-84fa26655d52', DATE '2026-12-14', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:16+00'),
    ('41f14090-3e47-548a-ba85-ddd958f27fbe', '985c76ca-5574-595d-b9a6-f451f857865f', DATE '2026-12-14', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:17+00'),
    ('c99d1b09-7e15-5c1c-8905-42c6f4478302', 'f8b7a552-97ae-5cbf-8eba-2f56d5f2794f', DATE '2026-12-14', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:18+00'),
    ('5926ac19-71d5-5fe6-9133-1c952008bbb2', 'f9e1b860-1f50-5290-a969-369a8d7f50ed', DATE '2026-12-15', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:19+00'),
    ('c1863d9e-8439-5dd8-88cc-8c1e24a93e6d', '12f17b4c-7da6-5fea-a2f7-e150907bef66', DATE '2026-12-16', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:20+00'),
    ('f6b0261c-ac88-5256-b042-8a26416bd029', 'a9887e2d-5ffa-5c47-b167-4b67a5745ff0', DATE '2026-12-16', 'REPOT', NULL, TIMESTAMPTZ '2026-12-03 12:03:21+00'),
    ('5127c480-4ba7-5b04-9b3f-3be9ab51e0a9', '8f840e95-45b5-5713-b306-e900ae01113e', DATE '2026-12-16', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:22+00'),
    ('c4220f45-6df6-5a4f-8b04-ba8547dede47', 'e4573086-0487-54b6-87bd-4e255e5cbd0e', DATE '2026-12-17', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:23+00'),
    ('2082953f-d12b-5aff-93f0-23ddbde600eb', '44b51388-e1c3-5559-899d-01e86d9a6fe5', DATE '2026-12-18', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:24+00'),
    ('66fb95b0-ce04-5f5f-a49d-e56193f1b2e3', '6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', DATE '2026-12-18', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:25+00'),
    ('fae46701-900b-5e81-947a-9b97191852b3', 'bfaab70a-a4e0-55fb-be13-29b014309375', DATE '2026-12-18', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:26+00'),
    ('878395e7-2f62-5ebb-a662-810765ca697d', 'd9385519-3c7f-5563-8daa-42a6c92161bb', DATE '2026-12-19', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:27+00'),
    ('87525206-21dd-5a8b-b4fc-8228fb597a87', 'a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', DATE '2026-12-19', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:28+00'),
    ('3a04ba29-cbbf-5a24-a8fe-8958d21f0c80', 'db2c9185-0e17-502f-8b32-934793e9811f', DATE '2026-12-19', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:29+00'),
    ('31f83e02-bdfc-567f-ad14-e7347ac71cf4', '84fafe5f-36a8-5130-8559-9fe8322d02f3', DATE '2026-12-20', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:30+00'),
    ('9f131797-83be-50a9-9664-96d7693cd860', '2b3ee159-261a-54e1-819c-2dd266bd8cfc', DATE '2026-12-20', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:31+00'),
    ('f8b4fe11-64d8-5b0d-b01c-b6d5d4ba681d', '8a42cd3c-b6f2-5c7e-a964-1380a457930c', DATE '2026-12-20', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:32+00'),
    ('54dbedde-1ab7-5211-9f31-e0f9627f78cc', '6023d9d5-0258-5389-bd14-66a0bf9bf431', DATE '2026-12-21', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:33+00'),
    ('64c9eb9a-bdf6-5485-b759-6efb3690d0a0', 'fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', DATE '2026-12-21', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:34+00'),
    ('3ee018dd-a1de-53f0-96c1-b729e97d9a7e', '45052e60-568b-5b0e-9a4c-7f94c515d355', DATE '2026-12-21', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:35+00'),
    ('9c686b80-7518-547d-8b38-bf7826c86ccc', '21502ac5-7484-5d67-b357-84fa26655d52', DATE '2026-12-21', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:36+00'),
    ('663e1df8-a6dd-5b71-813a-398a7fe0e00a', '985c76ca-5574-595d-b9a6-f451f857865f', DATE '2026-12-21', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:37+00'),
    ('e070cb89-3c92-5521-a2c5-608768d2c691', 'f8b7a552-97ae-5cbf-8eba-2f56d5f2794f', DATE '2026-12-21', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:38+00'),
    ('db330f6c-6abb-530d-9fa0-63e826858c5b', '930197fd-0a8d-5b47-b250-f4f834c0f2f7', DATE '2026-12-22', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:39+00'),
    ('a30cb748-dc1f-5827-8c2c-0fd8d7d1bf51', 'acf7c439-fa4c-5d63-993a-2a71fc7f126e', DATE '2026-12-22', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:40+00'),
    ('802f2d52-7424-59fe-a378-2fe047771d10', 'f9e1b860-1f50-5290-a969-369a8d7f50ed', DATE '2026-12-23', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:41+00'),
    ('91b112fe-8a32-57a4-8a99-4f5acd573a0e', '12f17b4c-7da6-5fea-a2f7-e150907bef66', DATE '2026-12-23', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:42+00'),
    ('f3f9aac1-682c-5d09-a806-54d346be6ce2', 'a9887e2d-5ffa-5c47-b167-4b67a5745ff0', DATE '2026-12-23', 'VISUAL', NULL, TIMESTAMPTZ '2026-12-03 12:03:43+00'),
    ('6cb77bd6-8dad-5477-bfcc-91c37db09858', '8f840e95-45b5-5713-b306-e900ae01113e', DATE '2026-12-23', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:44+00'),
    ('dbf3cd2e-57e6-55e1-b8cb-38a99b373e09', 'd9385519-3c7f-5563-8daa-42a6c92161bb', DATE '2026-12-26', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:45+00'),
    ('1117790f-e3de-5686-8efa-ecfec8da07b8', 'a9a4e8ff-5f36-5aad-8651-1bd0f20a5883', DATE '2026-12-26', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:46+00'),
    ('6653b76d-381a-50f0-91a1-5d96bce6f834', '6b7d9fbb-5e30-5fa4-8497-5c0a5b3f9193', DATE '2026-12-26', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:47+00'),
    ('315b4e2a-2f7d-57cf-bde2-127bebb5452e', 'db2c9185-0e17-502f-8b32-934793e9811f', DATE '2026-12-26', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:48+00'),
    ('1594d413-8986-5f80-bd89-87e805435ba1', 'e4573086-0487-54b6-87bd-4e255e5cbd0e', DATE '2026-12-27', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:49+00'),
    ('f1125de8-4b5c-52c7-8eca-a60a938cb3fe', '44b51388-e1c3-5559-899d-01e86d9a6fe5', DATE '2026-12-27', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:50+00'),
    ('47edad07-cbbf-5c41-8242-9bc5a58cb550', 'bfaab70a-a4e0-55fb-be13-29b014309375', DATE '2026-12-27', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:51+00'),
    ('df13a088-9ed7-5430-9265-126b9d1c2eac', '6023d9d5-0258-5389-bd14-66a0bf9bf431', DATE '2026-12-28', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:52+00'),
    ('3ec671e5-19ed-5fde-9a91-1ad0bc2da4db', 'fab33711-d9ca-5eca-8c0a-bcde9cfce0d3', DATE '2026-12-28', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:53+00'),
    ('4924ddd2-d6a5-5841-b465-c6034e6e267f', '45052e60-568b-5b0e-9a4c-7f94c515d355', DATE '2026-12-28', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:54+00'),
    ('b31aec58-cd77-5e12-8517-ba728e94900c', '21502ac5-7484-5d67-b357-84fa26655d52', DATE '2026-12-28', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:55+00'),
    ('aef07f5c-eed1-56a5-9ea4-1fbf8af1c0a7', '985c76ca-5574-595d-b9a6-f451f857865f', DATE '2026-12-28', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:56+00'),
    ('590b7053-66de-5f66-902f-afb26e92879a', 'f8b7a552-97ae-5cbf-8eba-2f56d5f2794f', DATE '2026-12-28', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:57+00'),
    ('c9debd44-2538-5c36-aaa6-49573b174a2e', '2b3ee159-261a-54e1-819c-2dd266bd8cfc', DATE '2026-12-28', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:58+00'),
    ('7b36a327-d17c-5e05-9cb9-89a226af7eaf', '8a42cd3c-b6f2-5c7e-a964-1380a457930c', DATE '2026-12-28', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:03:59+00'),
    ('4694c1e9-6df0-5c4f-b2c1-6b552e56109e', '930197fd-0a8d-5b47-b250-f4f834c0f2f7', DATE '2026-12-29', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:04:00+00'),
    ('804258e3-1d23-5a7c-9ab8-64191b632892', 'acf7c439-fa4c-5d63-993a-2a71fc7f126e', DATE '2026-12-29', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:04:01+00'),
    ('870c7853-7097-5401-8d01-79cd79cd349a', 'f9e1b860-1f50-5290-a969-369a8d7f50ed', DATE '2026-12-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:04:02+00'),
    ('ed080cce-ae32-581b-9b17-45a045065d5a', '12f17b4c-7da6-5fea-a2f7-e150907bef66', DATE '2026-12-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:04:03+00'),
    ('049a2349-6910-5d93-b8c2-47bb6d9e985c', 'a9887e2d-5ffa-5c47-b167-4b67a5745ff0', DATE '2026-12-30', 'VISUAL', NULL, TIMESTAMPTZ '2026-12-03 12:04:04+00'),
    ('e844a899-d2ff-53c3-8cee-e1ab2244ffd2', '8f840e95-45b5-5713-b306-e900ae01113e', DATE '2026-12-30', 'CHECK', NULL, TIMESTAMPTZ '2026-12-03 12:04:05+00');

INSERT INTO plant_care_entry_translation (entry_id, language_code, location, action, precaution, note) VALUES
('7c4d50a3-7527-5d6c-95be-0b042dcb284a', 'EN', 'Living room · right windowsill', 'Check moisture, do not water by routine', 'Water only when the bark is almost dry and the roots have turned silvery', NULL),
('7c4d50a3-7527-5d6c-95be-0b042dcb284a', 'DE', 'Wohnzimmer · rechte Fensterbank', 'Feuchtigkeit prüfen, nicht routinemäßig gießen', 'Nur gießen, wenn die Rinde fast trocken ist und die Wurzeln silbrig geworden sind', NULL),
('7c4d50a3-7527-5d6c-95be-0b042dcb284a', 'RU', 'Зал · правый подоконник', 'Проверить влажность. Не поливать автоматически', 'Полить лишь при почти сухой коре и посеребревших корнях', NULL),
('18d043dc-b9ce-568f-824e-f86e9a98803d', 'EN', 'Kitchen · large table, balcony door', 'Watered 23.11.2026 (confirmed by the owner)', 'Water if dry to 3–5 cm and not damp further down', 'Watered as recommended, actual amount not stated. Next check: 30.11.2026.'),
('18d043dc-b9ce-568f-824e-f86e9a98803d', 'DE', 'Küche · großer Tisch, Balkontür', 'Gegossen am 23.11.2026 (vom Besitzer bestätigt)', 'Gießen, wenn 3–5 cm tief trocken und darunter nicht feucht', 'Nach Empfehlung gegossen, tatsächliche Menge nicht angegeben. Nächste Kontrolle: 30.11.2026.'),
('18d043dc-b9ce-568f-824e-f86e9a98803d', 'RU', 'Кухня · большой стол, балконная дверь', 'Полито 23.11.2026 (подтверждено пользователем)', 'Полить, если сухо на 3–5 см и глубже нет сырости', 'Полив по рекомендациям. Фактический объём не указан. Следующая проверка: 30.11.2026.'),
('5ef5691a-47b6-5358-b913-9412972efb25', 'EN', 'Kitchen · small table, closer to the window', 'Watered 23.11.2026 (confirmed by the owner)', 'Because the soil is dense, check the bottom of the root ball. Do not go by the dry surface crust.', 'Watered as recommended, actual amount not stated. Next check: 28.11.2026.'),
('5ef5691a-47b6-5358-b913-9412972efb25', 'DE', 'Küche · kleiner Tisch, näher am Fenster', 'Gegossen am 23.11.2026 (vom Besitzer bestätigt)', 'Wegen der dichten Erde den unteren Teil des Wurzelballens prüfen. Nicht nach der trockenen Oberflächenkruste urteilen.', 'Nach Empfehlung gegossen, tatsächliche Menge nicht angegeben. Nächste Kontrolle: 28.11.2026.'),
('5ef5691a-47b6-5358-b913-9412972efb25', 'RU', 'Кухня · малый стол, ближе к окну', 'Полито 23.11.2026 (подтверждено пользователем)', 'Из-за плотного грунта проверять низ кома. Не ориентироваться на сухую корку.', 'Полив по рекомендациям. Фактический объём не указан. Следующая проверка: 28.11.2026.'),
('9df9b669-df15-5eb3-a6d3-afb5631383c8', 'EN', 'Kitchen · small table', 'Do not water, observe', 'If moist further down, skip watering.', NULL),
('9df9b669-df15-5eb3-a6d3-afb5631383c8', 'DE', 'Küche · kleiner Tisch', 'Nicht gießen, beobachten', 'Wenn es tiefer feucht ist, das Gießen auslassen.', NULL),
('9df9b669-df15-5eb3-a6d3-afb5631383c8', 'RU', 'Кухня · малый стол', 'Не поливать, наблюдать', 'Если глубже влажно — полив пропустить.', NULL),
('d4c9c253-568c-54c3-a8bf-85ea6cdf66c2', 'EN', 'Kitchen · left windowsill', 'Do not water, observe', 'Do not water the dormant bulb. Repot by 22.12.', NULL),
('d4c9c253-568c-54c3-a8bf-85ea6cdf66c2', 'DE', 'Küche · linke Fensterbank', 'Nicht gießen, beobachten', 'Die ruhende Zwiebel nicht gießen. Bis 22.12. umtopfen.', NULL),
('d4c9c253-568c-54c3-a8bf-85ea6cdf66c2', 'RU', 'Кухня · левый подоконник', 'Не поливать, наблюдать', 'Не поливать спящую луковицу. Пересадить до 22.12.', NULL),
('8239522f-2561-5b9d-b119-9a8bc99a1fed', 'EN', 'Kitchen · windowsill', 'Watered 23.11.2026 (confirmed by the owner)', 'Water when the top 2–4 cm have dried and it is not damp further down', 'Watered as recommended, actual amount not stated. Next check: 30.11.2026.'),
('8239522f-2561-5b9d-b119-9a8bc99a1fed', 'DE', 'Küche · Fensterbank', 'Gegossen am 23.11.2026 (vom Besitzer bestätigt)', 'Gießen, wenn die oberen 2–4 cm abgetrocknet sind und es darunter nicht feucht ist', 'Nach Empfehlung gegossen, tatsächliche Menge nicht angegeben. Nächste Kontrolle: 30.11.2026.'),
('8239522f-2561-5b9d-b119-9a8bc99a1fed', 'RU', 'Кухня · подоконник', 'Полито 23.11.2026 (подтверждено пользователем)', 'Полить при подсыхании верхних 2–4 см и отсутствии сырости глубже', 'Полив по рекомендациям. Фактический объём не указан. Следующая проверка: 30.11.2026.'),
('fc1f644b-3650-56f4-b226-90ed37f01a24', 'EN', 'Kitchen · windowsill', 'Watered 23.11.2026 (confirmed by the owner)', 'Go by the state of the bark and roots. Do not leave water in the cachepot.', 'Watered as recommended, actual amount not stated. Next check: 30.11.2026.'),
('fc1f644b-3650-56f4-b226-90ed37f01a24', 'DE', 'Küche · Fensterbank', 'Gegossen am 23.11.2026 (vom Besitzer bestätigt)', 'Nach dem Zustand von Rinde und Wurzeln richten. Kein Wasser im Übertopf stehen lassen.', 'Nach Empfehlung gegossen, tatsächliche Menge nicht angegeben. Nächste Kontrolle: 30.11.2026.'),
('fc1f644b-3650-56f4-b226-90ed37f01a24', 'RU', 'Кухня · подоконник', 'Полито 23.11.2026 (подтверждено пользователем)', 'По состоянию коры и корней. Не оставлять воду в кашпо.', 'Полив по рекомендациям. Фактический объём не указан. Следующая проверка: 30.11.2026.'),
('d33b4567-860c-5729-b91d-600dfc56e1c4', 'EN', 'Kitchen · windowsill', 'Watered 23.11.2026 (confirmed by the owner)', 'If the root ball is dry, soak it for 10–15 min and let it drain completely.', 'Watered as recommended, actual amount not stated. Next check: 27.11.2026.'),
('d33b4567-860c-5729-b91d-600dfc56e1c4', 'DE', 'Küche · Fensterbank', 'Gegossen am 23.11.2026 (vom Besitzer bestätigt)', 'Wenn der Wurzelballen trocken ist, 10–15 Min. ins Tauchbad geben und vollständig abtropfen lassen.', 'Nach Empfehlung gegossen, tatsächliche Menge nicht angegeben. Nächste Kontrolle: 27.11.2026.'),
('d33b4567-860c-5729-b91d-600dfc56e1c4', 'RU', 'Кухня · подоконник', 'Полито 23.11.2026 (подтверждено пользователем)', 'Если корневой ком сухой — погрузить на 10–15 мин, дать полностью стечь.', 'Полив по рекомендациям. Фактический объём не указан. Следующая проверка: 27.11.2026.'),
('e1c7f282-25c2-5481-906d-4e2784662244', 'EN', 'Kitchen · windowsill', 'Watered 23.11.2026 (confirmed by the owner)', 'After checking at depth, water moderately once the soil has dried halfway down', 'Watered as recommended, actual amount not stated. Next check: 30.11.2026.'),
('e1c7f282-25c2-5481-906d-4e2784662244', 'DE', 'Küche · Fensterbank', 'Gegossen am 23.11.2026 (vom Besitzer bestätigt)', 'Nach Prüfung in der Tiefe mäßig gießen, wenn die Erde bis zur Hälfte abgetrocknet ist', 'Nach Empfehlung gegossen, tatsächliche Menge nicht angegeben. Nächste Kontrolle: 30.11.2026.'),
('e1c7f282-25c2-5481-906d-4e2784662244', 'RU', 'Кухня · подоконник', 'Полито 23.11.2026 (подтверждено пользователем)', 'После глубокой проверки умеренный полив при просыхании до середины', 'Полив по рекомендациям. Фактический объём не указан. Следующая проверка: 30.11.2026.'),
('6af4209c-38ff-588d-8865-c1ae08af4df4', 'EN', 'Kitchen · windowsill', 'Do not water, observe', 'Do not water until it has dried at depth', NULL),
('6af4209c-38ff-588d-8865-c1ae08af4df4', 'DE', 'Küche · Fensterbank', 'Nicht gießen, beobachten', 'Nicht gießen, bis es in der Tiefe abgetrocknet ist', NULL),
('6af4209c-38ff-588d-8865-c1ae08af4df4', 'RU', 'Кухня · подоконник', 'Не поливать, наблюдать', 'Не поливать до просыхания на глубине', NULL),
('cb8bb1aa-0f11-5d15-bab1-9e7e3516515f', 'EN', 'Kitchen · small table', 'Do not water, observe', 'Moisture after overwatering: check at depth, keep the saucer empty.', NULL),
('cb8bb1aa-0f11-5d15-bab1-9e7e3516515f', 'DE', 'Küche · kleiner Tisch', 'Nicht gießen, beobachten', 'Feuchtigkeit nach dem Übergießen: in der Tiefe prüfen, Untersetzer leer halten.', NULL),
('cb8bb1aa-0f11-5d15-bab1-9e7e3516515f', 'RU', 'Кухня · малый стол', 'Не поливать, наблюдать', 'Влажность после перелива: проверять на глубине, поддон держать пустым.', NULL),
('07438c69-9ccd-54c0-8be3-03f454d87188', 'EN', 'Kitchen · small table', 'Watered 23.11.2026 (confirmed by the owner)', 'If the inside of the root ball is dry, water with drainage and pour off the excess', 'Watered as recommended, actual amount not stated. Next check: 30.11.2026.'),
('07438c69-9ccd-54c0-8be3-03f454d87188', 'DE', 'Küche · kleiner Tisch', 'Gegossen am 23.11.2026 (vom Besitzer bestätigt)', 'Wenn der Wurzelballen innen trocken ist, mit Drainage gießen und überschüssiges Wasser abgießen', 'Nach Empfehlung gegossen, tatsächliche Menge nicht angegeben. Nächste Kontrolle: 30.11.2026.'),
('07438c69-9ccd-54c0-8be3-03f454d87188', 'RU', 'Кухня · малый стол', 'Полито 23.11.2026 (подтверждено пользователем)', 'При сухом внутреннем коме полить с дренажом и сливом воды', 'Полив по рекомендациям. Фактический объём не указан. Следующая проверка: 30.11.2026.'),
('a68a41db-058f-5237-a76d-5117509361bc', 'EN', 'Kitchen · small table', 'Watered 23.11.2026 (confirmed by the owner)', 'Water only if the bottom layer is dry too', 'Watered as recommended, actual amount not stated. Next check: 27.11.2026.'),
('a68a41db-058f-5237-a76d-5117509361bc', 'DE', 'Küche · kleiner Tisch', 'Gegossen am 23.11.2026 (vom Besitzer bestätigt)', 'Nur gießen, wenn auch die untere Schicht trocken ist', 'Nach Empfehlung gegossen, tatsächliche Menge nicht angegeben. Nächste Kontrolle: 27.11.2026.'),
('a68a41db-058f-5237-a76d-5117509361bc', 'RU', 'Кухня · малый стол', 'Полито 23.11.2026 (подтверждено пользователем)', 'Полить, только если нижний слой тоже сух', 'Полив по рекомендациям. Фактический объём не указан. Следующая проверка: 27.11.2026.'),
('8c8217be-0e1e-5330-bf06-e906ea872945', 'EN', 'Living room · on the stand, by the window', 'Do not water, observe', 'If the soil is moist, skip watering. Watch for leaf drop.', NULL),
('8c8217be-0e1e-5330-bf06-e906ea872945', 'DE', 'Wohnzimmer · auf dem Ständer, am Fenster', 'Nicht gießen, beobachten', 'Wenn die Erde feucht ist, das Gießen auslassen. Auf Blattabwurf achten.', NULL),
('8c8217be-0e1e-5330-bf06-e906ea872945', 'RU', 'Зал · на подставке, у окна', 'Не поливать, наблюдать', 'Если грунт влажный — полив пропустить. Следить за опадением листьев.', NULL),
('9a99fa0a-ab1e-5ce9-ace8-0e818d1e0794', 'EN', 'Living room · left windowsill', 'Watered 23.11.2026 (confirmed by the owner)', 'If the root ball is truly dry, water and pour off the excess', 'Watered as recommended, actual amount not stated. Next check: 30.11.2026.'),
('9a99fa0a-ab1e-5ce9-ace8-0e818d1e0794', 'DE', 'Wohnzimmer · linke Fensterbank', 'Gegossen am 23.11.2026 (vom Besitzer bestätigt)', 'Wenn der Wurzelballen wirklich trocken ist, gießen und den Überschuss abgießen', 'Nach Empfehlung gegossen, tatsächliche Menge nicht angegeben. Nächste Kontrolle: 30.11.2026.'),
('9a99fa0a-ab1e-5ce9-ace8-0e818d1e0794', 'RU', 'Зал · левый подоконник', 'Полито 23.11.2026 (подтверждено пользователем)', 'При действительно сухом коме полить и слить остаток', 'Полив по рекомендациям. Фактический объём не указан. Следующая проверка: 30.11.2026.'),
('93c55dfb-2e2f-56ec-92b7-5c3e4bb824b3', 'EN', 'Living room · windowsill, red pot', 'Do not water, observe', 'Only when completely dry. In winter, watering can be skipped more often.', NULL),
('93c55dfb-2e2f-56ec-92b7-5c3e4bb824b3', 'DE', 'Wohnzimmer · Fensterbank, roter Topf', 'Nicht gießen, beobachten', 'Nur bei vollständigem Abtrocknen. Im Winter kann das Gießen öfter ausfallen.', NULL),
('93c55dfb-2e2f-56ec-92b7-5c3e4bb824b3', 'RU', 'Зал · подоконник, красный горшок', 'Не поливать, наблюдать', 'Только при полном просыхании. Зимой чаще можно пропускать полив.', NULL),
('91ee5a01-3c02-582a-996e-e196ca54dd29', 'EN', 'Living room · windowsill, white stand', 'Watered 23.11.2026 (confirmed by the owner)', 'If the bottom layer is dry, water and let it drain completely', 'Watered as recommended, actual amount not stated. Next check: 30.11.2026.'),
('91ee5a01-3c02-582a-996e-e196ca54dd29', 'DE', 'Wohnzimmer · Fensterbank, weißer Ständer', 'Gegossen am 23.11.2026 (vom Besitzer bestätigt)', 'Wenn die untere Schicht trocken ist, gießen und vollständig ablaufen lassen', 'Nach Empfehlung gegossen, tatsächliche Menge nicht angegeben. Nächste Kontrolle: 30.11.2026.'),
('91ee5a01-3c02-582a-996e-e196ca54dd29', 'RU', 'Зал · подоконник, белая подставка', 'Полито 23.11.2026 (подтверждено пользователем)', 'При сухом нижнем слое полить с полным стоком', 'Полив по рекомендациям. Фактический объём не указан. Следующая проверка: 30.11.2026.'),
('dfbaf55f-e32b-5068-9f97-01cfd95a7c4d', 'EN', 'Living room · under the stand, yellow cachepot', 'Do not water, observe', 'Entry of 23.11: watering postponed. On 02.12 an inner pot was found in the cachepot, repotting was put off until spring and the plant was watered.', NULL),
('dfbaf55f-e32b-5068-9f97-01cfd95a7c4d', 'DE', 'Wohnzimmer · unter dem Ständer, gelber Übertopf', 'Nicht gießen, beobachten', 'Eintrag vom 23.11: Gießen verschoben. Am 02.12 wurde ein Innentopf im Übertopf gefunden, das Umtopfen auf das Frühjahr verschoben und die Pflanze gegossen.', NULL),
('dfbaf55f-e32b-5068-9f97-01cfd95a7c4d', 'RU', 'Зал · под подставкой, жёлтое кашпо', 'Не поливать, наблюдать', 'Запись от 23.11: полив отложен. 02.12 найден внутренний горшок в кашпо, пересадка отменена до весны и растение полито.', NULL),
('54e32ed7-2bd1-595e-b797-75ab0010898c', 'EN', 'Living room · windowsill', 'Watered 23.11.2026 (confirmed by the owner)', 'Water only when the root ball is completely dry', 'Watered as recommended, actual amount not stated. Next check: 05.12.2026.'),
('54e32ed7-2bd1-595e-b797-75ab0010898c', 'DE', 'Wohnzimmer · Fensterbank', 'Gegossen am 23.11.2026 (vom Besitzer bestätigt)', 'Nur gießen, wenn der Wurzelballen vollständig trocken ist', 'Nach Empfehlung gegossen, tatsächliche Menge nicht angegeben. Nächste Kontrolle: 05.12.2026.'),
('54e32ed7-2bd1-595e-b797-75ab0010898c', 'RU', 'Зал · подоконник', 'Полито 23.11.2026 (подтверждено пользователем)', 'Полить лишь при полностью сухом коме', 'Полив по рекомендациям. Фактический объём не указан. Следующая проверка: 05.12.2026.'),
('cff49e8a-ce00-522e-a33e-7e16cc19bfca', 'EN', 'Living room · windowsill', 'Watered 23.11.2026 (confirmed by the owner)', 'Before watering, make sure the inner pot has drainage holes.', 'Watered as recommended, actual amount not stated. Next check: 30.11.2026.'),
('cff49e8a-ce00-522e-a33e-7e16cc19bfca', 'DE', 'Wohnzimmer · Fensterbank', 'Gegossen am 23.11.2026 (vom Besitzer bestätigt)', 'Vor dem Gießen sicherstellen, dass der Innentopf Abzugslöcher hat.', 'Nach Empfehlung gegossen, tatsächliche Menge nicht angegeben. Nächste Kontrolle: 30.11.2026.'),
('cff49e8a-ce00-522e-a33e-7e16cc19bfca', 'RU', 'Зал · подоконник', 'Полито 23.11.2026 (подтверждено пользователем)', 'Перед поливом убедиться, что у внутреннего горшка есть отверстия.', 'Полив по рекомендациям. Фактический объём не указан. Следующая проверка: 30.11.2026.'),
('40d041ae-253a-52b6-9591-130d181101bc', 'EN', 'Living room · windowsill', 'Do not water, observe', 'Do not water while the roots are green and moist and the bark is damp.', NULL),
('40d041ae-253a-52b6-9591-130d181101bc', 'DE', 'Wohnzimmer · Fensterbank', 'Nicht gießen, beobachten', 'Nicht gießen, solange die Wurzeln grün und feucht sind und die Rinde nass ist.', NULL),
('40d041ae-253a-52b6-9591-130d181101bc', 'RU', 'Зал · подоконник', 'Не поливать, наблюдать', 'Не поливать при зелёных влажных корнях и сырой коре.', NULL),
('be7d30cb-27b7-58d9-8f97-59fd36acb3fb', 'EN', 'Living room · windowsill', 'Do not water, observe', 'Do not water while the roots are green and moist and the bark is damp.', NULL),
('be7d30cb-27b7-58d9-8f97-59fd36acb3fb', 'DE', 'Wohnzimmer · Fensterbank', 'Nicht gießen, beobachten', 'Nicht gießen, solange die Wurzeln grün und feucht sind und die Rinde nass ist.', NULL),
('be7d30cb-27b7-58d9-8f97-59fd36acb3fb', 'RU', 'Зал · подоконник', 'Не поливать, наблюдать', 'Не поливать при зелёных влажных корнях и сырой коре.', NULL),
('e0c3624a-66bb-5606-8007-c40be910b6c2', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Moisture after overwatering: check at depth, keep the saucer empty.', NULL),
('e0c3624a-66bb-5606-8007-c40be910b6c2', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Feuchtigkeit nach dem Übergießen: in der Tiefe prüfen, Untersetzer leer halten.', NULL),
('e0c3624a-66bb-5606-8007-c40be910b6c2', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Влажность после перелива: проверять на глубине, поддон держать пустым.', NULL),
('dc9e5a52-4771-55fb-a41c-d388be244c4b', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'If the root ball is dry, soak it for 10–15 min and let it drain completely.', NULL),
('dc9e5a52-4771-55fb-a41c-d388be244c4b', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen trocken ist, 10–15 Min. ins Tauchbad geben und vollständig abtropfen lassen.', NULL),
('dc9e5a52-4771-55fb-a41c-d388be244c4b', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если корневой ком сухой — погрузить на 10–15 мин, дать полностью стечь.', NULL),
('c829b936-b0e2-5ff3-98e7-460bb5909aef', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Water only if the bottom layer is dry too', NULL),
('c829b936-b0e2-5ff3-98e7-460bb5909aef', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn auch die untere Schicht trocken ist', NULL),
('c829b936-b0e2-5ff3-98e7-460bb5909aef', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить, только если нижний слой тоже сух', NULL),
('f9e88e8b-40a2-5ffe-a990-2a9a4e8248ca', 'EN', 'Living room · on the stand, by the window', 'Check the soil/bark and saucer, water if needed', 'If the soil is moist, skip watering. Watch for leaf drop.', NULL),
('f9e88e8b-40a2-5ffe-a990-2a9a4e8248ca', 'DE', 'Wohnzimmer · auf dem Ständer, am Fenster', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn die Erde feucht ist, das Gießen auslassen. Auf Blattabwurf achten.', NULL),
('f9e88e8b-40a2-5ffe-a990-2a9a4e8248ca', 'RU', 'Зал · на подставке, у окна', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если грунт влажный — полив пропустить. Следить за опадением листьев.', NULL),
('b1891c1b-0376-51c8-9a12-ee74e753e530', 'EN', 'Kitchen · small table, closer to the window', 'Check the soil/bark and saucer, water if needed', 'Because the soil is dense, check the bottom of the root ball. Do not go by the dry surface crust.', NULL),
('b1891c1b-0376-51c8-9a12-ee74e753e530', 'DE', 'Küche · kleiner Tisch, näher am Fenster', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wegen der dichten Erde den unteren Teil des Wurzelballens prüfen. Nicht nach der trockenen Oberflächenkruste urteilen.', NULL),
('b1891c1b-0376-51c8-9a12-ee74e753e530', 'RU', 'Кухня · малый стол, ближе к окну', 'Проверить грунт/кору и поддон. При необходимости полить', 'Из-за плотного грунта проверять низ кома. Не ориентироваться на сухую корку.', NULL),
('5b8faca0-d63d-5077-8841-986d0c0982f1', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If moist further down, skip watering.', NULL),
('5b8faca0-d63d-5077-8841-986d0c0982f1', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn es tiefer feucht ist, das Gießen auslassen.', NULL),
('5b8faca0-d63d-5077-8841-986d0c0982f1', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если глубже влажно — полив пропустить.', NULL),
('1d6bf736-bca9-5d43-a86f-37fddffd3f05', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water until it has dried at depth', NULL),
('1d6bf736-bca9-5d43-a86f-37fddffd3f05', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, bis es in der Tiefe abgetrocknet ist', NULL),
('1d6bf736-bca9-5d43-a86f-37fddffd3f05', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать до просыхания на глубине', NULL),
('538dc85c-2023-5a03-a518-a5522c0f4e43', 'EN', 'Living room · right windowsill', 'Check the soil/bark and saucer, water if needed', 'Water only when the bark is almost dry and the roots have turned silvery', NULL),
('538dc85c-2023-5a03-a518-a5522c0f4e43', 'DE', 'Wohnzimmer · rechte Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn die Rinde fast trocken ist und die Wurzeln silbrig geworden sind', NULL),
('538dc85c-2023-5a03-a518-a5522c0f4e43', 'RU', 'Зал · правый подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить лишь при почти сухой коре и посеребревших корнях', NULL),
('79ac3f39-d66c-5544-83f8-df31d9542933', 'EN', 'Kitchen · large table, balcony door', 'Check the soil/bark and saucer, water if needed', 'Water if dry to 3–5 cm and not damp further down', NULL),
('79ac3f39-d66c-5544-83f8-df31d9542933', 'DE', 'Küche · großer Tisch, Balkontür', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Gießen, wenn 3–5 cm tief trocken und darunter nicht feucht', NULL),
('79ac3f39-d66c-5544-83f8-df31d9542933', 'RU', 'Кухня · большой стол, балконная дверь', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить, если сухо на 3–5 см и глубже нет сырости', NULL),
('f1db8faf-3c39-5bf5-abff-1bd3c8455b0e', 'EN', 'Kitchen · left windowsill', 'Inspect the bulb and growth, no watering during dormancy', 'Do not water the dormant bulb. Repot by 22.12.', NULL),
('f1db8faf-3c39-5bf5-abff-1bd3c8455b0e', 'DE', 'Küche · linke Fensterbank', 'Zwiebel und Wachstum prüfen, kein Gießen in der Ruhezeit', 'Die ruhende Zwiebel nicht gießen. Bis 22.12. umtopfen.', NULL),
('f1db8faf-3c39-5bf5-abff-1bd3c8455b0e', 'RU', 'Кухня · левый подоконник', 'Осмотреть луковицу и рост. Без полива в период покоя', 'Не поливать спящую луковицу. Пересадить до 22.12.', NULL),
('c221abdc-6448-5e1c-ad05-9bbb4a8381b4', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Water when the top 2–4 cm have dried and it is not damp further down', NULL),
('c221abdc-6448-5e1c-ad05-9bbb4a8381b4', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Gießen, wenn die oberen 2–4 cm abgetrocknet sind und es darunter nicht feucht ist', NULL),
('c221abdc-6448-5e1c-ad05-9bbb4a8381b4', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить при подсыхании верхних 2–4 см и отсутствии сырости глубже', NULL),
('8159b961-350e-59f7-8bb2-ac87d61481de', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Go by the state of the bark and roots. Do not leave water in the cachepot.', NULL),
('8159b961-350e-59f7-8bb2-ac87d61481de', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nach dem Zustand von Rinde und Wurzeln richten. Kein Wasser im Übertopf stehen lassen.', NULL),
('8159b961-350e-59f7-8bb2-ac87d61481de', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'По состоянию коры и корней. Не оставлять воду в кашпо.', NULL),
('e4583298-fd72-5f6f-b6c9-0fa31ca6867b', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'After checking at depth, water moderately once the soil has dried halfway down', NULL),
('e4583298-fd72-5f6f-b6c9-0fa31ca6867b', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nach Prüfung in der Tiefe mäßig gießen, wenn die Erde bis zur Hälfte abgetrocknet ist', NULL),
('e4583298-fd72-5f6f-b6c9-0fa31ca6867b', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'После глубокой проверки умеренный полив при просыхании до середины', NULL),
('5e712d95-a99b-5136-87ea-401c3f8d2322', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If the inside of the root ball is dry, water with drainage and pour off the excess', NULL),
('5e712d95-a99b-5136-87ea-401c3f8d2322', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen innen trocken ist, mit Drainage gießen und überschüssiges Wasser abgießen', NULL),
('5e712d95-a99b-5136-87ea-401c3f8d2322', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'При сухом внутреннем коме полить с дренажом и сливом воды', NULL),
('853a24ac-7010-5104-981f-d898ed81a260', 'EN', 'Living room · left windowsill', 'Check the soil/bark and saucer, water if needed', 'If the root ball is truly dry, water and pour off the excess', NULL),
('853a24ac-7010-5104-981f-d898ed81a260', 'DE', 'Wohnzimmer · linke Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen wirklich trocken ist, gießen und den Überschuss abgießen', NULL),
('853a24ac-7010-5104-981f-d898ed81a260', 'RU', 'Зал · левый подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'При действительно сухом коме полить и слить остаток', NULL),
('8ca59700-6f12-53b4-b2d4-3540a3216bed', 'EN', 'Living room · windowsill, white stand', 'Check the soil/bark and saucer, water if needed', 'If the bottom layer is dry, water and let it drain completely', NULL),
('8ca59700-6f12-53b4-b2d4-3540a3216bed', 'DE', 'Wohnzimmer · Fensterbank, weißer Ständer', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn die untere Schicht trocken ist, gießen und vollständig ablaufen lassen', NULL),
('8ca59700-6f12-53b4-b2d4-3540a3216bed', 'RU', 'Зал · подоконник, белая подставка', 'Проверить грунт/кору и поддон. При необходимости полить', 'При сухом нижнем слое полить с полным стоком', NULL),
('02559dc2-9221-52d7-8aa9-645bf7f6320f', 'EN', 'Living room · windowsill', 'Check the soil/bark and saucer, water if needed', 'Before watering, make sure the inner pot has drainage holes.', NULL),
('02559dc2-9221-52d7-8aa9-645bf7f6320f', 'DE', 'Wohnzimmer · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Vor dem Gießen sicherstellen, dass der Innentopf Abzugslöcher hat.', NULL),
('02559dc2-9221-52d7-8aa9-645bf7f6320f', 'RU', 'Зал · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Перед поливом убедиться, что у внутреннего горшка есть отверстия.', NULL),
('c71610e8-2869-5c26-bd0a-c47606f1897e', 'EN', 'Living room · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water while the roots are green and moist and the bark is damp.', NULL),
('c71610e8-2869-5c26-bd0a-c47606f1897e', 'DE', 'Wohnzimmer · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, solange die Wurzeln grün und feucht sind und die Rinde nass ist.', NULL),
('c71610e8-2869-5c26-bd0a-c47606f1897e', 'RU', 'Зал · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать при зелёных влажных корнях и сырой коре.', NULL),
('c7ecf81d-8741-5b2c-bcbc-c5ffb035f5d0', 'EN', 'Living room · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water while the roots are green and moist and the bark is damp.', NULL),
('c7ecf81d-8741-5b2c-bcbc-c5ffb035f5d0', 'DE', 'Wohnzimmer · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, solange die Wurzeln grün und feucht sind und die Rinde nass ist.', NULL),
('c7ecf81d-8741-5b2c-bcbc-c5ffb035f5d0', 'RU', 'Зал · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать при зелёных влажных корнях и сырой коре.', NULL),
('e3755ffc-6097-5930-aac2-c9d41d50452b', 'EN', 'Kitchen · windowsill', '01.12.2026: soil/bark still moist, not watered', 'Do not water until dry — for orchids, judge by the roots and bark', 'Moist, watering skipped. Next check: 05.12.2026.'),
('e3755ffc-6097-5930-aac2-c9d41d50452b', 'DE', 'Küche · Fensterbank', '01.12.2026: Erde/Rinde noch feucht, nicht gegossen', 'Nicht gießen, bis es abgetrocknet ist — bei Orchideen nach Wurzeln und Rinde beurteilen', 'Feucht, Gießen ausgelassen. Nächste Kontrolle: 05.12.2026.'),
('e3755ffc-6097-5930-aac2-c9d41d50452b', 'RU', 'Кухня · подоконник', '01.12.2026: грунт/кора ещё влажные, не поливали', 'Не поливать до просыхания. Для орхидей учитывать корни и кору', 'Влажно. Полив пропущен. Следующая проверка: 05.12.2026.'),
('c62f3bc8-4ece-5e1b-b93c-2dd628e42afa', 'EN', 'Kitchen · chair by the window', '01.12.2026: watered again (confirmed) — since the previous watering the leaves look much better', 'Because the soil is dense, check the inside of the root ball — no water should stay in the saucer', 'Leaves clearly improved after 23.11, watered 01.12, amount not stated. Next check: 03.12.2026.'),
('c62f3bc8-4ece-5e1b-b93c-2dd628e42afa', 'DE', 'Küche · Stuhl am Fenster', '01.12.2026: erneut gegossen (bestätigt) — seit dem letzten Gießen sehen die Blätter deutlich besser aus', 'Wegen der dichten Erde das Innere des Wurzelballens prüfen — im Untersetzer darf kein Wasser stehen bleiben', 'Blätter nach dem 23.11 deutlich besser, gegossen am 01.12, Menge nicht angegeben. Nächste Kontrolle: 03.12.2026.'),
('c62f3bc8-4ece-5e1b-b93c-2dd628e42afa', 'RU', 'Кухня · стул у окна', '01.12.2026: повторно полито (подтверждено). После прошлого полива листья стали выглядеть значительно лучше', 'Из-за плотного грунта проверить внутреннюю часть кома. Вода в поддоне не должна оставаться', 'Листья заметно улучшились после 23.11. Полив 01.12. Объём не указан. Следующая проверка: 03.12.2026.'),
('cc519564-eed1-55ca-b725-691b23a7b25a', 'EN', 'Kitchen · small table', '01.12.2026: watered (confirmed)', 'Amount of water not reported — the next date is a check only', 'Watered 01.12.2026. Next check: 05.12.2026.'),
('cc519564-eed1-55ca-b725-691b23a7b25a', 'DE', 'Küche · kleiner Tisch', '01.12.2026: gegossen (bestätigt)', 'Wassermenge nicht mitgeteilt — der nächste Termin ist nur eine Kontrolle', 'Gegossen am 01.12.2026. Nächste Kontrolle: 05.12.2026.'),
('cc519564-eed1-55ca-b725-691b23a7b25a', 'RU', 'Кухня · малый стол', '01.12.2026: полив выполнен (подтверждено)', 'Объём воды не сообщён. Следующая дата — только проверка', 'Полито 01.12.2026. Следующая проверка: 05.12.2026.'),
('90fe8227-c09d-5d5d-a217-9d9021a4858d', 'EN', 'Kitchen · dining table', '01.12.2026: soil/bark still moist, not watered', 'Do not water until dry — for orchids, judge by the roots and bark', 'Moist, watering skipped. Next check: 05.12.2026.'),
('90fe8227-c09d-5d5d-a217-9d9021a4858d', 'DE', 'Küche · Esstisch', '01.12.2026: Erde/Rinde noch feucht, nicht gegossen', 'Nicht gießen, bis es abgetrocknet ist — bei Orchideen nach Wurzeln und Rinde beurteilen', 'Feucht, Gießen ausgelassen. Nächste Kontrolle: 05.12.2026.'),
('90fe8227-c09d-5d5d-a217-9d9021a4858d', 'RU', 'Кухня · обеденный стол', '01.12.2026: грунт/кора ещё влажные, не поливали', 'Не поливать до просыхания. Для орхидей учитывать корни и кору', 'Влажно. Полив пропущен. Следующая проверка: 05.12.2026.'),
('dea324a4-bc7b-54e7-902f-50360bc66b9e', 'EN', 'Kitchen · windowsill', '01.12.2026: watered (confirmed)', 'Amount of water not reported — the next date is a check only', 'Watered 01.12.2026. Next check: 03.12.2026.'),
('dea324a4-bc7b-54e7-902f-50360bc66b9e', 'DE', 'Küche · Fensterbank', '01.12.2026: gegossen (bestätigt)', 'Wassermenge nicht mitgeteilt — der nächste Termin ist nur eine Kontrolle', 'Gegossen am 01.12.2026. Nächste Kontrolle: 03.12.2026.'),
('dea324a4-bc7b-54e7-902f-50360bc66b9e', 'RU', 'Кухня · подоконник', '01.12.2026: полив выполнен (подтверждено)', 'Объём воды не сообщён. Следующая дата — только проверка', 'Полито 01.12.2026. Следующая проверка: 03.12.2026.'),
('819d5dbb-87c7-53bf-a5b2-7b0ba94a1908', 'EN', 'Kitchen · windowsill', '01.12.2026: watered (confirmed)', 'Amount of water not reported — the next date is a check only', 'Watered 01.12.2026. Next check: 05.12.2026.'),
('819d5dbb-87c7-53bf-a5b2-7b0ba94a1908', 'DE', 'Küche · Fensterbank', '01.12.2026: gegossen (bestätigt)', 'Wassermenge nicht mitgeteilt — der nächste Termin ist nur eine Kontrolle', 'Gegossen am 01.12.2026. Nächste Kontrolle: 05.12.2026.'),
('819d5dbb-87c7-53bf-a5b2-7b0ba94a1908', 'RU', 'Кухня · подоконник', '01.12.2026: полив выполнен (подтверждено)', 'Объём воды не сообщён. Следующая дата — только проверка', 'Полито 01.12.2026. Следующая проверка: 05.12.2026.'),
('e0828a67-8121-5987-ae41-c4151e5265d1', 'EN', 'Kitchen · small table', '01.12: soil still moist — not watered', 'After the earlier overwatering, wait until it dries out and keep the saucer empty', 'Checked: moist, not watered. Next check: 04.12.2026.'),
('e0828a67-8121-5987-ae41-c4151e5265d1', 'DE', 'Küche · kleiner Tisch', '01.12: Erde noch feucht — nicht gegossen', 'Nach dem früheren Übergießen das Abtrocknen abwarten und den Untersetzer leer halten', 'Geprüft: feucht, nicht gegossen. Nächste Kontrolle: 04.12.2026.'),
('e0828a67-8121-5987-ae41-c4151e5265d1', 'RU', 'Кухня · малый стол', '01.12: грунт ещё влажный — полив не проводился', 'После прежнего перелива дождаться просушки. Поддон держать пустым', 'Проверено: влажно, без полива. Следующая проверка: 04.12.2026.'),
('e0cc0a11-c7cb-541f-89e4-86c7e9f0afed', 'EN', 'Kitchen · small table', '01.12.2026: watered (confirmed)', 'Amount of water not reported — the next date is a check only', 'Watered 01.12.2026. Next check: 05.12.2026.'),
('e0cc0a11-c7cb-541f-89e4-86c7e9f0afed', 'DE', 'Küche · kleiner Tisch', '01.12.2026: gegossen (bestätigt)', 'Wassermenge nicht mitgeteilt — der nächste Termin ist nur eine Kontrolle', 'Gegossen am 01.12.2026. Nächste Kontrolle: 05.12.2026.'),
('e0cc0a11-c7cb-541f-89e4-86c7e9f0afed', 'RU', 'Кухня · малый стол', '01.12.2026: полив выполнен (подтверждено)', 'Объём воды не сообщён. Следующая дата — только проверка', 'Полито 01.12.2026. Следующая проверка: 05.12.2026.'),
('943c900b-cddd-5feb-8260-87c43a7a98bd', 'EN', 'Kitchen · stand next to the table', '01.12.2026: watered (confirmed)', 'Amount of water not reported — the next date is a check only', 'Watered 01.12.2026. Next check: 06.12.2026.'),
('943c900b-cddd-5feb-8260-87c43a7a98bd', 'DE', 'Küche · Ständer neben dem Tisch', '01.12.2026: gegossen (bestätigt)', 'Wassermenge nicht mitgeteilt — der nächste Termin ist nur eine Kontrolle', 'Gegossen am 01.12.2026. Nächste Kontrolle: 06.12.2026.'),
('943c900b-cddd-5feb-8260-87c43a7a98bd', 'RU', 'Кухня · подставка рядом со столом', '01.12.2026: полив выполнен (подтверждено)', 'Объём воды не сообщён. Следующая дата — только проверка', 'Полито 01.12.2026. Следующая проверка: 06.12.2026.'),
('82cfd563-d7f3-5063-a2bc-7400b9c94a08', 'EN', 'Kitchen · windowsill', '01.12.2026: soil/bark still moist, not watered', 'Do not water until dry — for orchids, judge by the roots and bark', 'Moist, watering skipped. Next check: 05.12.2026.'),
('82cfd563-d7f3-5063-a2bc-7400b9c94a08', 'DE', 'Küche · Fensterbank', '01.12.2026: Erde/Rinde noch feucht, nicht gegossen', 'Nicht gießen, bis es abgetrocknet ist — bei Orchideen nach Wurzeln und Rinde beurteilen', 'Feucht, Gießen ausgelassen. Nächste Kontrolle: 05.12.2026.'),
('82cfd563-d7f3-5063-a2bc-7400b9c94a08', 'RU', 'Кухня · подоконник', '01.12.2026: грунт/кора ещё влажные, не поливали', 'Не поливать до просыхания. Для орхидей учитывать корни и кору', 'Влажно. Полив пропущен. Следующая проверка: 05.12.2026.'),
('4aa441d3-7d8e-5887-aeaf-4af1878fde3e', 'EN', 'Kitchen · windowsill', '01.12.2026: soil/bark still moist, not watered', 'Do not water until dry — for orchids, judge by the roots and bark', 'Moist, watering skipped. Next check: 05.12.2026.'),
('4aa441d3-7d8e-5887-aeaf-4af1878fde3e', 'DE', 'Küche · Fensterbank', '01.12.2026: Erde/Rinde noch feucht, nicht gegossen', 'Nicht gießen, bis es abgetrocknet ist — bei Orchideen nach Wurzeln und Rinde beurteilen', 'Feucht, Gießen ausgelassen. Nächste Kontrolle: 05.12.2026.'),
('4aa441d3-7d8e-5887-aeaf-4af1878fde3e', 'RU', 'Кухня · подоконник', '01.12.2026: грунт/кора ещё влажные, не поливали', 'Не поливать до просыхания. Для орхидей учитывать корни и кору', 'Влажно. Полив пропущен. Следующая проверка: 05.12.2026.'),
('04008afa-3e9e-5897-908e-c1e3eebfaecc', 'EN', 'Kitchen · chair by the window', 'Check the soil/bark and saucer, water if needed', 'Because the soil is dense, check the bottom of the root ball. Do not go by the dry surface crust.', NULL),
('04008afa-3e9e-5897-908e-c1e3eebfaecc', 'DE', 'Küche · Stuhl am Fenster', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wegen der dichten Erde den unteren Teil des Wurzelballens prüfen. Nicht nach der trockenen Oberflächenkruste urteilen.', NULL),
('04008afa-3e9e-5897-908e-c1e3eebfaecc', 'RU', 'Кухня · стул у окна', 'Проверить грунт/кору и поддон. При необходимости полить', 'Из-за плотного грунта проверять низ кома. Не ориентироваться на сухую корку.', NULL),
('885467a0-02b5-5073-8a3d-e33a7ef7a4f3', 'EN', 'Kitchen · windowsill', 'Check moisture after the 01.12 watering, do not water if the substrate is moist', 'Date for a check only — watering depends on the state of the root ball', NULL),
('885467a0-02b5-5073-8a3d-e33a7ef7a4f3', 'DE', 'Küche · Fensterbank', 'Nach dem Gießen am 01.12 die Feuchtigkeit prüfen, bei feuchtem Substrat nicht gießen', 'Termin nur zur Kontrolle — das Gießen hängt vom Zustand des Wurzelballens ab', NULL),
('885467a0-02b5-5073-8a3d-e33a7ef7a4f3', 'RU', 'Кухня · подоконник', 'После полива 01.12 проверить влажность. При влажном субстрате не поливать', 'Дата только для проверки. Полив зависит от состояния кома', NULL),
('29d9ff99-944a-559c-8343-d4cc9a86e7f5', 'EN', 'Kitchen · small table', 'Recheck the substrate after the 01.12 inspection', 'Water only when it has dried enough, no standing water', NULL),
('29d9ff99-944a-559c-8343-d4cc9a86e7f5', 'DE', 'Küche · kleiner Tisch', 'Substrat nach der Inspektion vom 01.12 erneut prüfen', 'Nur bei ausreichender Abtrocknung gießen, keine Staunässe', NULL),
('29d9ff99-944a-559c-8343-d4cc9a86e7f5', 'RU', 'Кухня · малый стол', 'Повторно проверить состояние субстрата после осмотра 01.12', 'Полить только при достаточной просушке. Без застоя воды', NULL),
('80e06cce-1aad-5569-828c-864f54204d14', 'EN', 'Kitchen · small table', 'After the 02.12 watering, check that there is no water in the cachepot and that the inner pot''s holes are open', 'Do not repot in December, recheck moisture on 09.12', 'Next check: 09.12.2026.'),
('80e06cce-1aad-5569-828c-864f54204d14', 'DE', 'Küche · kleiner Tisch', 'Nach dem Gießen am 02.12 prüfen, ob Wasser im Übertopf steht und ob die Abzugslöcher des Innentopfs frei sind', 'Im Dezember nicht umtopfen, Feuchtigkeit am 09.12 erneut prüfen', 'Nächste Kontrolle: 09.12.2026.'),
('80e06cce-1aad-5569-828c-864f54204d14', 'RU', 'Кухня · малый стол', 'После полива 02.12 проверить, нет ли воды в кашпо и открыты ли отверстия внутреннего горшка', 'Не пересаживать в декабре. Повторную проверку влажности провести 09.12', 'Следующая проверка: 09.12.2026.'),
('326477c6-0cee-55c2-bab5-a6f83d735e9d', 'EN', 'Kitchen · windowsill', 'Recheck the substrate after the 01.12 inspection', 'Water only when it has dried enough, no standing water', NULL),
('326477c6-0cee-55c2-bab5-a6f83d735e9d', 'DE', 'Küche · Fensterbank', 'Substrat nach der Inspektion vom 01.12 erneut prüfen', 'Nur bei ausreichender Abtrocknung gießen, keine Staunässe', NULL),
('326477c6-0cee-55c2-bab5-a6f83d735e9d', 'RU', 'Кухня · подоконник', 'Повторно проверить состояние субстрата после осмотра 01.12', 'Полить только при достаточной просушке. Без застоя воды', NULL),
('5b48671d-2579-53fe-93fb-7dba2644c4fc', 'EN', 'Kitchen · small table', 'Check moisture after the 01.12 watering, do not water if the substrate is moist', 'Date for a check only — watering depends on the state of the root ball', NULL),
('5b48671d-2579-53fe-93fb-7dba2644c4fc', 'DE', 'Küche · kleiner Tisch', 'Nach dem Gießen am 01.12 die Feuchtigkeit prüfen, bei feuchtem Substrat nicht gießen', 'Termin nur zur Kontrolle — das Gießen hängt vom Zustand des Wurzelballens ab', NULL),
('5b48671d-2579-53fe-93fb-7dba2644c4fc', 'RU', 'Кухня · малый стол', 'После полива 01.12 проверить влажность. При влажном субстрате не поливать', 'Дата только для проверки. Полив зависит от состояния кома', NULL),
('598e7fda-5b3a-550b-8448-f2cbcf5915e4', 'EN', 'Kitchen · dining table', 'Recheck the substrate after the 01.12 inspection', 'Water only when it has dried enough, no standing water', NULL),
('598e7fda-5b3a-550b-8448-f2cbcf5915e4', 'DE', 'Küche · Esstisch', 'Substrat nach der Inspektion vom 01.12 erneut prüfen', 'Nur bei ausreichender Abtrocknung gießen, keine Staunässe', NULL),
('598e7fda-5b3a-550b-8448-f2cbcf5915e4', 'RU', 'Кухня · обеденный стол', 'Повторно проверить состояние субстрата после осмотра 01.12', 'Полить только при достаточной просушке. Без застоя воды', NULL),
('688332ad-77d9-59b1-95b2-f6bf025ba938', 'EN', 'Kitchen · windowsill', 'Check moisture after the 01.12 watering, do not water if the substrate is moist', 'Date for a check only — watering depends on the state of the root ball', NULL),
('688332ad-77d9-59b1-95b2-f6bf025ba938', 'DE', 'Küche · Fensterbank', 'Nach dem Gießen am 01.12 die Feuchtigkeit prüfen, bei feuchtem Substrat nicht gießen', 'Termin nur zur Kontrolle — das Gießen hängt vom Zustand des Wurzelballens ab', NULL),
('688332ad-77d9-59b1-95b2-f6bf025ba938', 'RU', 'Кухня · подоконник', 'После полива 01.12 проверить влажность. При влажном субстрате не поливать', 'Дата только для проверки. Полив зависит от состояния кома', NULL),
('2b075c72-9685-5635-ab02-6eea34403294', 'EN', 'Kitchen · small table', 'Check moisture after the 01.12 watering, do not water if the substrate is moist', 'Date for a check only — watering depends on the state of the root ball', NULL),
('2b075c72-9685-5635-ab02-6eea34403294', 'DE', 'Küche · kleiner Tisch', 'Nach dem Gießen am 01.12 die Feuchtigkeit prüfen, bei feuchtem Substrat nicht gießen', 'Termin nur zur Kontrolle — das Gießen hängt vom Zustand des Wurzelballens ab', NULL),
('2b075c72-9685-5635-ab02-6eea34403294', 'RU', 'Кухня · малый стол', 'После полива 01.12 проверить влажность. При влажном субстрате не поливать', 'Дата только для проверки. Полив зависит от состояния кома', NULL),
('06b9bd88-6f60-5410-9166-2e15d5d64777', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Water only when the root ball is completely dry', NULL),
('06b9bd88-6f60-5410-9166-2e15d5d64777', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn der Wurzelballen vollständig trocken ist', NULL),
('06b9bd88-6f60-5410-9166-2e15d5d64777', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить лишь при полностью сухом коме', NULL),
('d096125c-ada6-5b6a-b2dc-c697eddf64d9', 'EN', 'Kitchen · windowsill', 'Recheck the substrate after the 01.12 inspection', 'Water only when it has dried enough, no standing water', NULL),
('d096125c-ada6-5b6a-b2dc-c697eddf64d9', 'DE', 'Küche · Fensterbank', 'Substrat nach der Inspektion vom 01.12 erneut prüfen', 'Nur bei ausreichender Abtrocknung gießen, keine Staunässe', NULL),
('d096125c-ada6-5b6a-b2dc-c697eddf64d9', 'RU', 'Кухня · подоконник', 'Повторно проверить состояние субстрата после осмотра 01.12', 'Полить только при достаточной просушке. Без застоя воды', NULL),
('1872042c-da1c-564f-8838-7f627e5ccb26', 'EN', 'Kitchen · windowsill', 'Recheck the substrate after the 01.12 inspection', 'Water only when it has dried enough, no standing water', NULL),
('1872042c-da1c-564f-8838-7f627e5ccb26', 'DE', 'Küche · Fensterbank', 'Substrat nach der Inspektion vom 01.12 erneut prüfen', 'Nur bei ausreichender Abtrocknung gießen, keine Staunässe', NULL),
('1872042c-da1c-564f-8838-7f627e5ccb26', 'RU', 'Кухня · подоконник', 'Повторно проверить состояние субстрата после осмотра 01.12', 'Полить только при достаточной просушке. Без застоя воды', NULL),
('5d8ebbe0-8e10-5ac5-9850-2f3e296537f3', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'If the root ball is dry, soak it for 10–15 min and let it drain completely.', NULL),
('5d8ebbe0-8e10-5ac5-9850-2f3e296537f3', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen trocken ist, 10–15 Min. ins Tauchbad geben und vollständig abtropfen lassen.', NULL),
('5d8ebbe0-8e10-5ac5-9850-2f3e296537f3', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если корневой ком сухой — погрузить на 10–15 мин, дать полностью стечь.', NULL),
('41da4ef2-fbde-5509-9fdf-f98284db1a86', 'EN', 'Kitchen · stand next to the table', 'Check moisture after the 01.12 watering, do not water if the substrate is moist', 'Date for a check only — watering depends on the state of the root ball', NULL),
('41da4ef2-fbde-5509-9fdf-f98284db1a86', 'DE', 'Küche · Ständer neben dem Tisch', 'Nach dem Gießen am 01.12 die Feuchtigkeit prüfen, bei feuchtem Substrat nicht gießen', 'Termin nur zur Kontrolle — das Gießen hängt vom Zustand des Wurzelballens ab', NULL),
('41da4ef2-fbde-5509-9fdf-f98284db1a86', 'RU', 'Кухня · подставка рядом со столом', 'После полива 01.12 проверить влажность. При влажном субстрате не поливать', 'Дата только для проверки. Полив зависит от состояния кома', NULL),
('a8aa1520-41c1-58ed-9493-86481a986029', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Only when completely dry. In winter, watering can be skipped more often.', NULL),
('a8aa1520-41c1-58ed-9493-86481a986029', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur bei vollständigem Abtrocknen. Im Winter kann das Gießen öfter ausfallen.', NULL),
('a8aa1520-41c1-58ed-9493-86481a986029', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Только при полном просыхании. Зимой чаще можно пропускать полив.', NULL),
('0119dd31-103f-5d47-8b8c-222cb10377ea', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water while the roots are green and moist and the bark is damp.', NULL),
('0119dd31-103f-5d47-8b8c-222cb10377ea', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, solange die Wurzeln grün und feucht sind und die Rinde nass ist.', NULL),
('0119dd31-103f-5d47-8b8c-222cb10377ea', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать при зелёных влажных корнях и сырой коре.', NULL),
('31ffb341-132a-55d2-8aea-5de1eeef9590', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water while the roots are green and moist and the bark is damp.', NULL),
('31ffb341-132a-55d2-8aea-5de1eeef9590', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, solange die Wurzeln grün und feucht sind und die Rinde nass ist.', NULL),
('31ffb341-132a-55d2-8aea-5de1eeef9590', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать при зелёных влажных корнях и сырой коре.', NULL),
('e9efab38-0b2a-5ef2-b663-c83ab4c3d426', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Water only when the bark is almost dry and the roots have turned silvery', NULL),
('e9efab38-0b2a-5ef2-b663-c83ab4c3d426', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn die Rinde fast trocken ist und die Wurzeln silbrig geworden sind', NULL),
('e9efab38-0b2a-5ef2-b663-c83ab4c3d426', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить лишь при почти сухой коре и посеребревших корнях', NULL),
('8442e6d8-a468-5334-b104-90f2f076d008', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Water when the top 2–4 cm have dried and it is not damp further down', NULL),
('8442e6d8-a468-5334-b104-90f2f076d008', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Gießen, wenn die oberen 2–4 cm abgetrocknet sind und es darunter nicht feucht ist', NULL),
('8442e6d8-a468-5334-b104-90f2f076d008', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить при подсыхании верхних 2–4 см и отсутствии сырости глубже', NULL),
('88172ab0-a5c2-58a7-926d-494c29c165f0', 'EN', 'Kitchen · dining table', 'Check the soil/bark and saucer, water if needed', 'Go by the state of the bark and roots. Do not leave water in the cachepot.', NULL),
('88172ab0-a5c2-58a7-926d-494c29c165f0', 'DE', 'Küche · Esstisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nach dem Zustand von Rinde und Wurzeln richten. Kein Wasser im Übertopf stehen lassen.', NULL),
('88172ab0-a5c2-58a7-926d-494c29c165f0', 'RU', 'Кухня · обеденный стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'По состоянию коры и корней. Не оставлять воду в кашпо.', NULL),
('985abcbb-9d99-52bf-88f0-a53d7566b64d', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'After checking at depth, water moderately once the soil has dried halfway down', NULL),
('985abcbb-9d99-52bf-88f0-a53d7566b64d', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nach Prüfung in der Tiefe mäßig gießen, wenn die Erde bis zur Hälfte abgetrocknet ist', NULL),
('985abcbb-9d99-52bf-88f0-a53d7566b64d', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'После глубокой проверки умеренный полив при просыхании до середины', NULL),
('590e10fc-9d4c-5d42-a4f4-13845ed8f7d7', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Moisture after overwatering: check at depth, keep the saucer empty.', NULL),
('590e10fc-9d4c-5d42-a4f4-13845ed8f7d7', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Feuchtigkeit nach dem Übergießen: in der Tiefe prüfen, Untersetzer leer halten.', NULL),
('590e10fc-9d4c-5d42-a4f4-13845ed8f7d7', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Влажность после перелива: проверять на глубине, поддон держать пустым.', NULL),
('59019cad-836e-510c-8f20-d648da883bef', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If the inside of the root ball is dry, water with drainage and pour off the excess', NULL),
('59019cad-836e-510c-8f20-d648da883bef', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen innen trocken ist, mit Drainage gießen und überschüssiges Wasser abgießen', NULL),
('59019cad-836e-510c-8f20-d648da883bef', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'При сухом внутреннем коме полить с дренажом и сливом воды', NULL),
('7139406d-72a6-57b8-abd2-fcb687917879', 'EN', 'Kitchen · chair by the window', 'Check the soil/bark and saucer, water if needed', 'If the root ball is truly dry, water and pour off the excess', NULL),
('7139406d-72a6-57b8-abd2-fcb687917879', 'DE', 'Küche · Stuhl am Fenster', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen wirklich trocken ist, gießen und den Überschuss abgießen', NULL),
('7139406d-72a6-57b8-abd2-fcb687917879', 'RU', 'Кухня · стул у окна', 'Проверить грунт/кору и поддон. При необходимости полить', 'При действительно сухом коме полить и слить остаток', NULL),
('304889f2-ef56-55c1-b3f3-fdb8e880fb52', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If the bottom layer is dry, water and let it drain completely', NULL),
('304889f2-ef56-55c1-b3f3-fdb8e880fb52', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn die untere Schicht trocken ist, gießen und vollständig ablaufen lassen', NULL),
('304889f2-ef56-55c1-b3f3-fdb8e880fb52', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'При сухом нижнем слое полить с полным стоком', NULL),
('02971ffa-2db6-506c-8e00-9a98c3d1f082', 'EN', 'Kitchen · next to the small table', 'Check the soil/bark and saucer, water if needed', 'Before watering, make sure the inner pot has drainage holes.', NULL),
('02971ffa-2db6-506c-8e00-9a98c3d1f082', 'DE', 'Küche · neben dem kleinen Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Vor dem Gießen sicherstellen, dass der Innentopf Abzugslöcher hat.', NULL),
('02971ffa-2db6-506c-8e00-9a98c3d1f082', 'RU', 'Кухня · рядом с малым столом', 'Проверить грунт/кору и поддон. При необходимости полить', 'Перед поливом убедиться, что у внутреннего горшка есть отверстия.', NULL),
('2fb2825f-3ab7-55d4-a2fd-99522893778e', 'EN', 'Kitchen · dining table', 'Check the soil/bark and saucer, water if needed', 'Water if dry to 3–5 cm and not damp further down', NULL),
('2fb2825f-3ab7-55d4-a2fd-99522893778e', 'DE', 'Küche · Esstisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Gießen, wenn 3–5 cm tief trocken und darunter nicht feucht', NULL),
('2fb2825f-3ab7-55d4-a2fd-99522893778e', 'RU', 'Кухня · обеденный стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить, если сухо на 3–5 см и глубже нет сырости', NULL),
('3d50fa18-33b6-5617-a602-075c43dd8e3d', 'EN', 'Kitchen · chair by the window', 'Check the soil/bark and saucer, water if needed', 'Because the soil is dense, check the bottom of the root ball. Do not go by the dry surface crust.', NULL),
('3d50fa18-33b6-5617-a602-075c43dd8e3d', 'DE', 'Küche · Stuhl am Fenster', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wegen der dichten Erde den unteren Teil des Wurzelballens prüfen. Nicht nach der trockenen Oberflächenkruste urteilen.', NULL),
('3d50fa18-33b6-5617-a602-075c43dd8e3d', 'RU', 'Кухня · стул у окна', 'Проверить грунт/кору и поддон. При необходимости полить', 'Из-за плотного грунта проверять низ кома. Не ориентироваться на сухую корку.', NULL),
('e46766d2-7768-5d51-af0e-0473bb95fcbe', 'EN', 'Kitchen · windowsill', 'Inspect the bulb and growth, no watering during dormancy', 'Do not water the dormant bulb. Repot by 22.12.', NULL),
('e46766d2-7768-5d51-af0e-0473bb95fcbe', 'DE', 'Küche · Fensterbank', 'Zwiebel und Wachstum prüfen, kein Gießen in der Ruhezeit', 'Die ruhende Zwiebel nicht gießen. Bis 22.12. umtopfen.', NULL),
('e46766d2-7768-5d51-af0e-0473bb95fcbe', 'RU', 'Кухня · подоконник', 'Осмотреть луковицу и рост. Без полива в период покоя', 'Не поливать спящую луковицу. Пересадить до 22.12.', NULL),
('7d7aa476-ee82-50b5-b810-03e8ec7427fe', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Water only if the bottom layer is dry too', NULL),
('7d7aa476-ee82-50b5-b810-03e8ec7427fe', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn auch die untere Schicht trocken ist', NULL),
('7d7aa476-ee82-50b5-b810-03e8ec7427fe', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить, только если нижний слой тоже сух', NULL),
('786029f5-0dd2-56f8-8c60-2406491585fe', 'EN', 'Kitchen · windowsill', 'Repot into loose substrate, gently spreading out only the accessible roots', 'White deposit removed, repotting into loose substrate', NULL),
('786029f5-0dd2-56f8-8c60-2406491585fe', 'DE', 'Küche · Fensterbank', 'In lockeres Substrat umtopfen, dabei nur die zugänglichen Wurzeln vorsichtig ausbreiten', 'Weißer Belag entfernt, Umtopfen in lockeres Substrat', NULL),
('786029f5-0dd2-56f8-8c60-2406491585fe', 'RU', 'Кухня · подоконник', 'Пересадить в рыхлый субстрат, аккуратно расправляя только доступные корни', 'Белый налёт удалён. Пересадка в рыхлый субстрат', NULL),
('60a485fb-5b70-50f6-b1b4-6a410a6e3b55', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If moist further down, skip watering.', NULL),
('60a485fb-5b70-50f6-b1b4-6a410a6e3b55', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn es tiefer feucht ist, das Gießen auslassen.', NULL),
('60a485fb-5b70-50f6-b1b4-6a410a6e3b55', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если глубже влажно — полив пропустить.', NULL),
('612d0498-d8e9-59ec-a983-830093a9baae', 'EN', 'Kitchen · stand next to the table', 'Check the soil/bark and saucer, water if needed', 'If the soil is moist, skip watering. Watch for leaf drop.', NULL),
('612d0498-d8e9-59ec-a983-830093a9baae', 'DE', 'Küche · Ständer neben dem Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn die Erde feucht ist, das Gießen auslassen. Auf Blattabwurf achten.', NULL),
('612d0498-d8e9-59ec-a983-830093a9baae', 'RU', 'Кухня · подставка рядом со столом', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если грунт влажный — полив пропустить. Следить за опадением листьев.', NULL),
('7962b115-329e-532d-a388-a41540dceb24', 'EN', 'Kitchen · small table', 'Check that the top 2–3 cm have dried and check the segments, water only if needed', 'The small inner pot sits in the yellow cachepot. Take it out to water, let it drain and empty any water from the cachepot.', NULL),
('7962b115-329e-532d-a388-a41540dceb24', 'DE', 'Küche · kleiner Tisch', 'Abtrocknen der oberen 2–3 cm und Zustand der Glieder prüfen, nur bei Bedarf gießen', 'Der kleine Innentopf steht im gelben Übertopf. Zum Gießen herausnehmen, abtropfen lassen und Wasser aus dem Übertopf ausgießen.', NULL),
('7962b115-329e-532d-a388-a41540dceb24', 'RU', 'Кухня · малый стол', 'Проверить просыхание верхних 2–3 см и состояние сегментов. Полив только при необходимости', 'Внутренний горшочек находится в жёлтом кашпо. Вынимать для полива, дать стечь, воду из кашпо выливать.', NULL),
('5c49b695-979d-5728-accd-1d39081abc2c', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water until it has dried at depth', NULL),
('5c49b695-979d-5728-accd-1d39081abc2c', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, bis es in der Tiefe abgetrocknet ist', NULL),
('5c49b695-979d-5728-accd-1d39081abc2c', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать до просыхания на глубине', NULL),
('cb5be16a-f6df-5f2f-9067-4bd3a6e2aa44', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Water only when the root ball is completely dry', NULL),
('cb5be16a-f6df-5f2f-9067-4bd3a6e2aa44', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn der Wurzelballen vollständig trocken ist', NULL),
('cb5be16a-f6df-5f2f-9067-4bd3a6e2aa44', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить лишь при полностью сухом коме', NULL),
('f13b1016-4560-5981-b648-f6bfd6242603', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water while the roots are green and moist and the bark is damp.', NULL),
('f13b1016-4560-5981-b648-f6bfd6242603', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, solange die Wurzeln grün und feucht sind und die Rinde nass ist.', NULL),
('f13b1016-4560-5981-b648-f6bfd6242603', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать при зелёных влажных корнях и сырой коре.', NULL),
('73d2706b-8d05-5fe8-ad89-a3ed5a8e24cb', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water while the roots are green and moist and the bark is damp.', NULL),
('73d2706b-8d05-5fe8-ad89-a3ed5a8e24cb', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, solange die Wurzeln grün und feucht sind und die Rinde nass ist.', NULL),
('73d2706b-8d05-5fe8-ad89-a3ed5a8e24cb', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать при зелёных влажных корнях и сырой коре.', NULL),
('b583534b-a854-5a42-bad1-c60dd56c28a6', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Water when the top 2–4 cm have dried and it is not damp further down', NULL),
('b583534b-a854-5a42-bad1-c60dd56c28a6', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Gießen, wenn die oberen 2–4 cm abgetrocknet sind und es darunter nicht feucht ist', NULL),
('b583534b-a854-5a42-bad1-c60dd56c28a6', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить при подсыхании верхних 2–4 см и отсутствии сырости глубже', NULL),
('e87a6145-00b9-5c6d-acd9-deea785c7ea2', 'EN', 'Kitchen · dining table', 'Check the soil/bark and saucer, water if needed', 'Go by the state of the bark and roots. Do not leave water in the cachepot.', NULL),
('e87a6145-00b9-5c6d-acd9-deea785c7ea2', 'DE', 'Küche · Esstisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nach dem Zustand von Rinde und Wurzeln richten. Kein Wasser im Übertopf stehen lassen.', NULL),
('e87a6145-00b9-5c6d-acd9-deea785c7ea2', 'RU', 'Кухня · обеденный стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'По состоянию коры и корней. Не оставлять воду в кашпо.', NULL),
('2d33ec21-e580-54cc-a711-5596c2053bcc', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'If the root ball is dry, soak it for 10–15 min and let it drain completely.', NULL),
('2d33ec21-e580-54cc-a711-5596c2053bcc', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen trocken ist, 10–15 Min. ins Tauchbad geben und vollständig abtropfen lassen.', NULL),
('2d33ec21-e580-54cc-a711-5596c2053bcc', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если корневой ком сухой — погрузить на 10–15 мин, дать полностью стечь.', NULL),
('781ca13b-3a44-54af-9031-e446156afcc3', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'After checking at depth, water moderately once the soil has dried halfway down', NULL),
('781ca13b-3a44-54af-9031-e446156afcc3', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nach Prüfung in der Tiefe mäßig gießen, wenn die Erde bis zur Hälfte abgetrocknet ist', NULL),
('781ca13b-3a44-54af-9031-e446156afcc3', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'После глубокой проверки умеренный полив при просыхании до середины', NULL),
('a7f840f9-2e40-5f1e-afc0-b5fb754d8d29', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Moisture after overwatering: check at depth, keep the saucer empty.', NULL),
('a7f840f9-2e40-5f1e-afc0-b5fb754d8d29', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Feuchtigkeit nach dem Übergießen: in der Tiefe prüfen, Untersetzer leer halten.', NULL),
('a7f840f9-2e40-5f1e-afc0-b5fb754d8d29', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Влажность после перелива: проверять на глубине, поддон держать пустым.', NULL),
('f05219b7-ef91-505a-8f0e-aa0a5a6f1d8e', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If the inside of the root ball is dry, water with drainage and pour off the excess', NULL),
('f05219b7-ef91-505a-8f0e-aa0a5a6f1d8e', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen innen trocken ist, mit Drainage gießen und überschüssiges Wasser abgießen', NULL),
('f05219b7-ef91-505a-8f0e-aa0a5a6f1d8e', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'При сухом внутреннем коме полить с дренажом и сливом воды', NULL),
('17971baf-aa04-5ab0-a613-10ac82459f45', 'EN', 'Kitchen · chair by the window', 'Check the soil/bark and saucer, water if needed', 'If the root ball is truly dry, water and pour off the excess', NULL),
('17971baf-aa04-5ab0-a613-10ac82459f45', 'DE', 'Küche · Stuhl am Fenster', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen wirklich trocken ist, gießen und den Überschuss abgießen', NULL),
('17971baf-aa04-5ab0-a613-10ac82459f45', 'RU', 'Кухня · стул у окна', 'Проверить грунт/кору и поддон. При необходимости полить', 'При действительно сухом коме полить и слить остаток', NULL),
('41f14090-3e47-548a-ba85-ddd958f27fbe', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If the bottom layer is dry, water and let it drain completely', NULL),
('41f14090-3e47-548a-ba85-ddd958f27fbe', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn die untere Schicht trocken ist, gießen und vollständig ablaufen lassen', NULL),
('41f14090-3e47-548a-ba85-ddd958f27fbe', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'При сухом нижнем слое полить с полным стоком', NULL),
('c99d1b09-7e15-5c1c-8905-42c6f4478302', 'EN', 'Kitchen · next to the small table', 'Check the soil/bark and saucer, water if needed', 'Before watering, make sure the inner pot has drainage holes.', NULL),
('c99d1b09-7e15-5c1c-8905-42c6f4478302', 'DE', 'Küche · neben dem kleinen Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Vor dem Gießen sicherstellen, dass der Innentopf Abzugslöcher hat.', NULL),
('c99d1b09-7e15-5c1c-8905-42c6f4478302', 'RU', 'Кухня · рядом с малым столом', 'Проверить грунт/кору и поддон. При необходимости полить', 'Перед поливом убедиться, что у внутреннего горшка есть отверстия.', NULL),
('5926ac19-71d5-5fe6-9133-1c952008bbb2', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Water only when the bark is almost dry and the roots have turned silvery', NULL),
('5926ac19-71d5-5fe6-9133-1c952008bbb2', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn die Rinde fast trocken ist und die Wurzeln silbrig geworden sind', NULL),
('5926ac19-71d5-5fe6-9133-1c952008bbb2', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить лишь при почти сухой коре и посеребревших корнях', NULL),
('c1863d9e-8439-5dd8-88cc-8c1e24a93e6d', 'EN', 'Kitchen · chair by the window', 'Check the soil/bark and saucer, water if needed', 'Because the soil is dense, check the bottom of the root ball. Do not go by the dry surface crust.', NULL),
('c1863d9e-8439-5dd8-88cc-8c1e24a93e6d', 'DE', 'Küche · Stuhl am Fenster', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wegen der dichten Erde den unteren Teil des Wurzelballens prüfen. Nicht nach der trockenen Oberflächenkruste urteilen.', NULL),
('c1863d9e-8439-5dd8-88cc-8c1e24a93e6d', 'RU', 'Кухня · стул у окна', 'Проверить грунт/кору и поддон. При необходимости полить', 'Из-за плотного грунта проверять низ кома. Не ориентироваться на сухую корку.', NULL),
('f6b0261c-ac88-5256-b042-8a26416bd029', 'EN', 'Kitchen · windowsill', 'Repot into a pot with drainage holes, do not bury the top third of the bulb', 'Repot, leaving the top third of the bulb above the substrate', NULL),
('f6b0261c-ac88-5256-b042-8a26416bd029', 'DE', 'Küche · Fensterbank', 'In einen Topf mit Abzugslöchern umtopfen, das obere Drittel der Zwiebel nicht eingraben', 'Umtopfen, das obere Drittel der Zwiebel über dem Substrat lassen', NULL),
('f6b0261c-ac88-5256-b042-8a26416bd029', 'RU', 'Кухня · подоконник', 'Пересадить в горшок с отверстиями. Не заглублять верхнюю треть луковицы', 'Пересадить, оставить верхнюю треть луковицы над субстратом', NULL),
('5127c480-4ba7-5b04-9b3f-3be9ab51e0a9', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Water only if the bottom layer is dry too', NULL),
('5127c480-4ba7-5b04-9b3f-3be9ab51e0a9', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn auch die untere Schicht trocken ist', NULL),
('5127c480-4ba7-5b04-9b3f-3be9ab51e0a9', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить, только если нижний слой тоже сух', NULL),
('c4220f45-6df6-5a4f-8b04-ba8547dede47', 'EN', 'Kitchen · dining table', 'Check the soil/bark and saucer, water if needed', 'Water if dry to 3–5 cm and not damp further down', NULL),
('c4220f45-6df6-5a4f-8b04-ba8547dede47', 'DE', 'Küche · Esstisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Gießen, wenn 3–5 cm tief trocken und darunter nicht feucht', NULL),
('c4220f45-6df6-5a4f-8b04-ba8547dede47', 'RU', 'Кухня · обеденный стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить, если сухо на 3–5 см и глубже нет сырости', NULL),
('2082953f-d12b-5aff-93f0-23ddbde600eb', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If moist further down, skip watering.', NULL),
('2082953f-d12b-5aff-93f0-23ddbde600eb', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn es tiefer feucht ist, das Gießen auslassen.', NULL),
('2082953f-d12b-5aff-93f0-23ddbde600eb', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если глубже влажно — полив пропустить.', NULL),
('66fb95b0-ce04-5f5f-a49d-e56193f1b2e3', 'EN', 'Kitchen · stand next to the table', 'Check the soil/bark and saucer, water if needed', 'If the soil is moist, skip watering. Watch for leaf drop.', NULL),
('66fb95b0-ce04-5f5f-a49d-e56193f1b2e3', 'DE', 'Küche · Ständer neben dem Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn die Erde feucht ist, das Gießen auslassen. Auf Blattabwurf achten.', NULL),
('66fb95b0-ce04-5f5f-a49d-e56193f1b2e3', 'RU', 'Кухня · подставка рядом со столом', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если грунт влажный — полив пропустить. Следить за опадением листьев.', NULL),
('fae46701-900b-5e81-947a-9b97191852b3', 'EN', 'Kitchen · small table', 'Check that the top 2–3 cm have dried and check the segments, water only if needed', 'The small inner pot sits in the yellow cachepot. Take it out to water, let it drain and empty any water from the cachepot.', NULL),
('fae46701-900b-5e81-947a-9b97191852b3', 'DE', 'Küche · kleiner Tisch', 'Abtrocknen der oberen 2–3 cm und Zustand der Glieder prüfen, nur bei Bedarf gießen', 'Der kleine Innentopf steht im gelben Übertopf. Zum Gießen herausnehmen, abtropfen lassen und Wasser aus dem Übertopf ausgießen.', NULL),
('fae46701-900b-5e81-947a-9b97191852b3', 'RU', 'Кухня · малый стол', 'Проверить просыхание верхних 2–3 см и состояние сегментов. Полив только при необходимости', 'Внутренний горшочек находится в жёлтом кашпо. Вынимать для полива, дать стечь, воду из кашпо выливать.', NULL),
('878395e7-2f62-5ebb-a662-810765ca697d', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'If the root ball is dry, soak it for 10–15 min and let it drain completely.', NULL),
('878395e7-2f62-5ebb-a662-810765ca697d', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen trocken ist, 10–15 Min. ins Tauchbad geben und vollständig abtropfen lassen.', NULL),
('878395e7-2f62-5ebb-a662-810765ca697d', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если корневой ком сухой — погрузить на 10–15 мин, дать полностью стечь.', NULL),
('87525206-21dd-5a8b-b4fc-8228fb597a87', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water until it has dried at depth', NULL),
('87525206-21dd-5a8b-b4fc-8228fb597a87', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, bis es in der Tiefe abgetrocknet ist', NULL),
('87525206-21dd-5a8b-b4fc-8228fb597a87', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать до просыхания на глубине', NULL),
('3a04ba29-cbbf-5a24-a8fe-8958d21f0c80', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Water only when the root ball is completely dry', NULL),
('3a04ba29-cbbf-5a24-a8fe-8958d21f0c80', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn der Wurzelballen vollständig trocken ist', NULL),
('3a04ba29-cbbf-5a24-a8fe-8958d21f0c80', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить лишь при полностью сухом коме', NULL),
('31f83e02-bdfc-567f-ad14-e7347ac71cf4', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Only when completely dry. In winter, watering can be skipped more often.', NULL),
('31f83e02-bdfc-567f-ad14-e7347ac71cf4', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur bei vollständigem Abtrocknen. Im Winter kann das Gießen öfter ausfallen.', NULL),
('31f83e02-bdfc-567f-ad14-e7347ac71cf4', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Только при полном просыхании. Зимой чаще можно пропускать полив.', NULL),
('9f131797-83be-50a9-9664-96d7693cd860', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water while the roots are green and moist and the bark is damp.', NULL),
('9f131797-83be-50a9-9664-96d7693cd860', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, solange die Wurzeln grün und feucht sind und die Rinde nass ist.', NULL),
('9f131797-83be-50a9-9664-96d7693cd860', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать при зелёных влажных корнях и сырой коре.', NULL),
('f8b4fe11-64d8-5b0d-b01c-b6d5d4ba681d', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water while the roots are green and moist and the bark is damp.', NULL),
('f8b4fe11-64d8-5b0d-b01c-b6d5d4ba681d', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, solange die Wurzeln grün und feucht sind und die Rinde nass ist.', NULL),
('f8b4fe11-64d8-5b0d-b01c-b6d5d4ba681d', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать при зелёных влажных корнях и сырой коре.', NULL),
('54dbedde-1ab7-5211-9f31-e0f9627f78cc', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'After checking at depth, water moderately once the soil has dried halfway down', NULL),
('54dbedde-1ab7-5211-9f31-e0f9627f78cc', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nach Prüfung in der Tiefe mäßig gießen, wenn die Erde bis zur Hälfte abgetrocknet ist', NULL),
('54dbedde-1ab7-5211-9f31-e0f9627f78cc', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'После глубокой проверки умеренный полив при просыхании до середины', NULL),
('64c9eb9a-bdf6-5485-b759-6efb3690d0a0', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Moisture after overwatering: check at depth, keep the saucer empty.', NULL),
('64c9eb9a-bdf6-5485-b759-6efb3690d0a0', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Feuchtigkeit nach dem Übergießen: in der Tiefe prüfen, Untersetzer leer halten.', NULL),
('64c9eb9a-bdf6-5485-b759-6efb3690d0a0', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Влажность после перелива: проверять на глубине, поддон держать пустым.', NULL),
('3ee018dd-a1de-53f0-96c1-b729e97d9a7e', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If the inside of the root ball is dry, water with drainage and pour off the excess', NULL),
('3ee018dd-a1de-53f0-96c1-b729e97d9a7e', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen innen trocken ist, mit Drainage gießen und überschüssiges Wasser abgießen', NULL),
('3ee018dd-a1de-53f0-96c1-b729e97d9a7e', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'При сухом внутреннем коме полить с дренажом и сливом воды', NULL),
('9c686b80-7518-547d-8b38-bf7826c86ccc', 'EN', 'Kitchen · chair by the window', 'Check the soil/bark and saucer, water if needed', 'If the root ball is truly dry, water and pour off the excess', NULL),
('9c686b80-7518-547d-8b38-bf7826c86ccc', 'DE', 'Küche · Stuhl am Fenster', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen wirklich trocken ist, gießen und den Überschuss abgießen', NULL),
('9c686b80-7518-547d-8b38-bf7826c86ccc', 'RU', 'Кухня · стул у окна', 'Проверить грунт/кору и поддон. При необходимости полить', 'При действительно сухом коме полить и слить остаток', NULL),
('663e1df8-a6dd-5b71-813a-398a7fe0e00a', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If the bottom layer is dry, water and let it drain completely', NULL),
('663e1df8-a6dd-5b71-813a-398a7fe0e00a', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn die untere Schicht trocken ist, gießen und vollständig ablaufen lassen', NULL),
('663e1df8-a6dd-5b71-813a-398a7fe0e00a', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'При сухом нижнем слое полить с полным стоком', NULL),
('e070cb89-3c92-5521-a2c5-608768d2c691', 'EN', 'Kitchen · next to the small table', 'Check the soil/bark and saucer, water if needed', 'Before watering, make sure the inner pot has drainage holes.', NULL),
('e070cb89-3c92-5521-a2c5-608768d2c691', 'DE', 'Küche · neben dem kleinen Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Vor dem Gießen sicherstellen, dass der Innentopf Abzugslöcher hat.', NULL),
('e070cb89-3c92-5521-a2c5-608768d2c691', 'RU', 'Кухня · рядом с малым столом', 'Проверить грунт/кору и поддон. При необходимости полить', 'Перед поливом убедиться, что у внутреннего горшка есть отверстия.', NULL),
('db330f6c-6abb-530d-9fa0-63e826858c5b', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Water when the top 2–4 cm have dried and it is not damp further down', NULL),
('db330f6c-6abb-530d-9fa0-63e826858c5b', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Gießen, wenn die oberen 2–4 cm abgetrocknet sind und es darunter nicht feucht ist', NULL),
('db330f6c-6abb-530d-9fa0-63e826858c5b', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить при подсыхании верхних 2–4 см и отсутствии сырости глубже', NULL),
('a30cb748-dc1f-5827-8c2c-0fd8d7d1bf51', 'EN', 'Kitchen · dining table', 'Check the soil/bark and saucer, water if needed', 'Go by the state of the bark and roots. Do not leave water in the cachepot.', NULL),
('a30cb748-dc1f-5827-8c2c-0fd8d7d1bf51', 'DE', 'Küche · Esstisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nach dem Zustand von Rinde und Wurzeln richten. Kein Wasser im Übertopf stehen lassen.', NULL),
('a30cb748-dc1f-5827-8c2c-0fd8d7d1bf51', 'RU', 'Кухня · обеденный стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'По состоянию коры и корней. Не оставлять воду в кашпо.', NULL),
('802f2d52-7424-59fe-a378-2fe047771d10', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Water only when the bark is almost dry and the roots have turned silvery', NULL),
('802f2d52-7424-59fe-a378-2fe047771d10', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn die Rinde fast trocken ist und die Wurzeln silbrig geworden sind', NULL),
('802f2d52-7424-59fe-a378-2fe047771d10', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить лишь при почти сухой коре и посеребревших корнях', NULL),
('91b112fe-8a32-57a4-8a99-4f5acd573a0e', 'EN', 'Kitchen · chair by the window', 'Check the soil/bark and saucer, water if needed', 'Because the soil is dense, check the bottom of the root ball. Do not go by the dry surface crust.', NULL),
('91b112fe-8a32-57a4-8a99-4f5acd573a0e', 'DE', 'Küche · Stuhl am Fenster', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wegen der dichten Erde den unteren Teil des Wurzelballens prüfen. Nicht nach der trockenen Oberflächenkruste urteilen.', NULL),
('91b112fe-8a32-57a4-8a99-4f5acd573a0e', 'RU', 'Кухня · стул у окна', 'Проверить грунт/кору и поддон. При необходимости полить', 'Из-за плотного грунта проверять низ кома. Не ориентироваться на сухую корку.', NULL),
('f3f9aac1-682c-5d09-a806-54d346be6ce2', 'EN', 'Kitchen · windowsill', 'Inspect the bulb and growth, no watering during dormancy', 'Do not water the dormant bulb. Repot by 22.12.', NULL),
('f3f9aac1-682c-5d09-a806-54d346be6ce2', 'DE', 'Küche · Fensterbank', 'Zwiebel und Wachstum prüfen, kein Gießen in der Ruhezeit', 'Die ruhende Zwiebel nicht gießen. Bis 22.12. umtopfen.', NULL),
('f3f9aac1-682c-5d09-a806-54d346be6ce2', 'RU', 'Кухня · подоконник', 'Осмотреть луковицу и рост. Без полива в период покоя', 'Не поливать спящую луковицу. Пересадить до 22.12.', NULL),
('6cb77bd6-8dad-5477-bfcc-91c37db09858', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Water only if the bottom layer is dry too', NULL),
('6cb77bd6-8dad-5477-bfcc-91c37db09858', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn auch die untere Schicht trocken ist', NULL),
('6cb77bd6-8dad-5477-bfcc-91c37db09858', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить, только если нижний слой тоже сух', NULL),
('dbf3cd2e-57e6-55e1-b8cb-38a99b373e09', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'If the root ball is dry, soak it for 10–15 min and let it drain completely.', NULL),
('dbf3cd2e-57e6-55e1-b8cb-38a99b373e09', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen trocken ist, 10–15 Min. ins Tauchbad geben und vollständig abtropfen lassen.', NULL),
('dbf3cd2e-57e6-55e1-b8cb-38a99b373e09', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если корневой ком сухой — погрузить на 10–15 мин, дать полностью стечь.', NULL),
('1117790f-e3de-5686-8efa-ecfec8da07b8', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water until it has dried at depth', NULL),
('1117790f-e3de-5686-8efa-ecfec8da07b8', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, bis es in der Tiefe abgetrocknet ist', NULL),
('1117790f-e3de-5686-8efa-ecfec8da07b8', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать до просыхания на глубине', NULL),
('6653b76d-381a-50f0-91a1-5d96bce6f834', 'EN', 'Kitchen · stand next to the table', 'Check the soil/bark and saucer, water if needed', 'If the soil is moist, skip watering. Watch for leaf drop.', NULL),
('6653b76d-381a-50f0-91a1-5d96bce6f834', 'DE', 'Küche · Ständer neben dem Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn die Erde feucht ist, das Gießen auslassen. Auf Blattabwurf achten.', NULL),
('6653b76d-381a-50f0-91a1-5d96bce6f834', 'RU', 'Кухня · подставка рядом со столом', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если грунт влажный — полив пропустить. Следить за опадением листьев.', NULL),
('315b4e2a-2f7d-57cf-bde2-127bebb5452e', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Water only when the root ball is completely dry', NULL),
('315b4e2a-2f7d-57cf-bde2-127bebb5452e', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn der Wurzelballen vollständig trocken ist', NULL),
('315b4e2a-2f7d-57cf-bde2-127bebb5452e', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить лишь при полностью сухом коме', NULL),
('1594d413-8986-5f80-bd89-87e805435ba1', 'EN', 'Kitchen · dining table', 'Check the soil/bark and saucer, water if needed', 'Water if dry to 3–5 cm and not damp further down', NULL),
('1594d413-8986-5f80-bd89-87e805435ba1', 'DE', 'Küche · Esstisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Gießen, wenn 3–5 cm tief trocken und darunter nicht feucht', NULL),
('1594d413-8986-5f80-bd89-87e805435ba1', 'RU', 'Кухня · обеденный стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить, если сухо на 3–5 см и глубже нет сырости', NULL),
('f1125de8-4b5c-52c7-8eca-a60a938cb3fe', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If moist further down, skip watering.', NULL),
('f1125de8-4b5c-52c7-8eca-a60a938cb3fe', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn es tiefer feucht ist, das Gießen auslassen.', NULL),
('f1125de8-4b5c-52c7-8eca-a60a938cb3fe', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Если глубже влажно — полив пропустить.', NULL),
('47edad07-cbbf-5c41-8242-9bc5a58cb550', 'EN', 'Kitchen · small table', 'Check that the top 2–3 cm have dried and check the segments, water only if needed', 'The small inner pot sits in the yellow cachepot. Take it out to water, let it drain and empty any water from the cachepot.', NULL),
('47edad07-cbbf-5c41-8242-9bc5a58cb550', 'DE', 'Küche · kleiner Tisch', 'Abtrocknen der oberen 2–3 cm und Zustand der Glieder prüfen, nur bei Bedarf gießen', 'Der kleine Innentopf steht im gelben Übertopf. Zum Gießen herausnehmen, abtropfen lassen und Wasser aus dem Übertopf ausgießen.', NULL),
('47edad07-cbbf-5c41-8242-9bc5a58cb550', 'RU', 'Кухня · малый стол', 'Проверить просыхание верхних 2–3 см и состояние сегментов. Полив только при необходимости', 'Внутренний горшочек находится в жёлтом кашпо. Вынимать для полива, дать стечь, воду из кашпо выливать.', NULL),
('df13a088-9ed7-5430-9265-126b9d1c2eac', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'After checking at depth, water moderately once the soil has dried halfway down', NULL),
('df13a088-9ed7-5430-9265-126b9d1c2eac', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nach Prüfung in der Tiefe mäßig gießen, wenn die Erde bis zur Hälfte abgetrocknet ist', NULL),
('df13a088-9ed7-5430-9265-126b9d1c2eac', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'После глубокой проверки умеренный полив при просыхании до середины', NULL),
('3ec671e5-19ed-5fde-9a91-1ad0bc2da4db', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Moisture after overwatering: check at depth, keep the saucer empty.', NULL),
('3ec671e5-19ed-5fde-9a91-1ad0bc2da4db', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Feuchtigkeit nach dem Übergießen: in der Tiefe prüfen, Untersetzer leer halten.', NULL),
('3ec671e5-19ed-5fde-9a91-1ad0bc2da4db', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Влажность после перелива: проверять на глубине, поддон держать пустым.', NULL),
('4924ddd2-d6a5-5841-b465-c6034e6e267f', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If the inside of the root ball is dry, water with drainage and pour off the excess', NULL),
('4924ddd2-d6a5-5841-b465-c6034e6e267f', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen innen trocken ist, mit Drainage gießen und überschüssiges Wasser abgießen', NULL),
('4924ddd2-d6a5-5841-b465-c6034e6e267f', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'При сухом внутреннем коме полить с дренажом и сливом воды', NULL),
('b31aec58-cd77-5e12-8517-ba728e94900c', 'EN', 'Kitchen · chair by the window', 'Check the soil/bark and saucer, water if needed', 'If the root ball is truly dry, water and pour off the excess', NULL),
('b31aec58-cd77-5e12-8517-ba728e94900c', 'DE', 'Küche · Stuhl am Fenster', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn der Wurzelballen wirklich trocken ist, gießen und den Überschuss abgießen', NULL),
('b31aec58-cd77-5e12-8517-ba728e94900c', 'RU', 'Кухня · стул у окна', 'Проверить грунт/кору и поддон. При необходимости полить', 'При действительно сухом коме полить и слить остаток', NULL),
('aef07f5c-eed1-56a5-9ea4-1fbf8af1c0a7', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'If the bottom layer is dry, water and let it drain completely', NULL),
('aef07f5c-eed1-56a5-9ea4-1fbf8af1c0a7', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wenn die untere Schicht trocken ist, gießen und vollständig ablaufen lassen', NULL),
('aef07f5c-eed1-56a5-9ea4-1fbf8af1c0a7', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'При сухом нижнем слое полить с полным стоком', NULL),
('590b7053-66de-5f66-902f-afb26e92879a', 'EN', 'Kitchen · next to the small table', 'Check the soil/bark and saucer, water if needed', 'Before watering, make sure the inner pot has drainage holes.', NULL),
('590b7053-66de-5f66-902f-afb26e92879a', 'DE', 'Küche · neben dem kleinen Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Vor dem Gießen sicherstellen, dass der Innentopf Abzugslöcher hat.', NULL),
('590b7053-66de-5f66-902f-afb26e92879a', 'RU', 'Кухня · рядом с малым столом', 'Проверить грунт/кору и поддон. При необходимости полить', 'Перед поливом убедиться, что у внутреннего горшка есть отверстия.', NULL),
('c9debd44-2538-5c36-aaa6-49573b174a2e', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water while the roots are green and moist and the bark is damp.', NULL),
('c9debd44-2538-5c36-aaa6-49573b174a2e', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, solange die Wurzeln grün und feucht sind und die Rinde nass ist.', NULL),
('c9debd44-2538-5c36-aaa6-49573b174a2e', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать при зелёных влажных корнях и сырой коре.', NULL),
('7b36a327-d17c-5e05-9cb9-89a226af7eaf', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Do not water while the roots are green and moist and the bark is damp.', NULL),
('7b36a327-d17c-5e05-9cb9-89a226af7eaf', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nicht gießen, solange die Wurzeln grün und feucht sind und die Rinde nass ist.', NULL),
('7b36a327-d17c-5e05-9cb9-89a226af7eaf', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Не поливать при зелёных влажных корнях и сырой коре.', NULL),
('4694c1e9-6df0-5c4f-b2c1-6b552e56109e', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Water when the top 2–4 cm have dried and it is not damp further down', NULL),
('4694c1e9-6df0-5c4f-b2c1-6b552e56109e', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Gießen, wenn die oberen 2–4 cm abgetrocknet sind und es darunter nicht feucht ist', NULL),
('4694c1e9-6df0-5c4f-b2c1-6b552e56109e', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить при подсыхании верхних 2–4 см и отсутствии сырости глубже', NULL),
('804258e3-1d23-5a7c-9ab8-64191b632892', 'EN', 'Kitchen · dining table', 'Check the soil/bark and saucer, water if needed', 'Go by the state of the bark and roots. Do not leave water in the cachepot.', NULL),
('804258e3-1d23-5a7c-9ab8-64191b632892', 'DE', 'Küche · Esstisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nach dem Zustand von Rinde und Wurzeln richten. Kein Wasser im Übertopf stehen lassen.', NULL),
('804258e3-1d23-5a7c-9ab8-64191b632892', 'RU', 'Кухня · обеденный стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'По состоянию коры и корней. Не оставлять воду в кашпо.', NULL),
('870c7853-7097-5401-8d01-79cd79cd349a', 'EN', 'Kitchen · windowsill', 'Check the soil/bark and saucer, water if needed', 'Water only when the bark is almost dry and the roots have turned silvery', NULL),
('870c7853-7097-5401-8d01-79cd79cd349a', 'DE', 'Küche · Fensterbank', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn die Rinde fast trocken ist und die Wurzeln silbrig geworden sind', NULL),
('870c7853-7097-5401-8d01-79cd79cd349a', 'RU', 'Кухня · подоконник', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить лишь при почти сухой коре и посеребревших корнях', NULL),
('ed080cce-ae32-581b-9b17-45a045065d5a', 'EN', 'Kitchen · chair by the window', 'Check the soil/bark and saucer, water if needed', 'Because the soil is dense, check the bottom of the root ball. Do not go by the dry surface crust.', NULL),
('ed080cce-ae32-581b-9b17-45a045065d5a', 'DE', 'Küche · Stuhl am Fenster', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Wegen der dichten Erde den unteren Teil des Wurzelballens prüfen. Nicht nach der trockenen Oberflächenkruste urteilen.', NULL),
('ed080cce-ae32-581b-9b17-45a045065d5a', 'RU', 'Кухня · стул у окна', 'Проверить грунт/кору и поддон. При необходимости полить', 'Из-за плотного грунта проверять низ кома. Не ориентироваться на сухую корку.', NULL),
('049a2349-6910-5d93-b8c2-47bb6d9e985c', 'EN', 'Kitchen · windowsill', 'Inspect the bulb and growth, no watering during dormancy', 'Do not water the dormant bulb. Repot by 22.12.', NULL),
('049a2349-6910-5d93-b8c2-47bb6d9e985c', 'DE', 'Küche · Fensterbank', 'Zwiebel und Wachstum prüfen, kein Gießen in der Ruhezeit', 'Die ruhende Zwiebel nicht gießen. Bis 22.12. umtopfen.', NULL),
('049a2349-6910-5d93-b8c2-47bb6d9e985c', 'RU', 'Кухня · подоконник', 'Осмотреть луковицу и рост. Без полива в период покоя', 'Не поливать спящую луковицу. Пересадить до 22.12.', NULL),
('e844a899-d2ff-53c3-8cee-e1ab2244ffd2', 'EN', 'Kitchen · small table', 'Check the soil/bark and saucer, water if needed', 'Water only if the bottom layer is dry too', NULL),
('e844a899-d2ff-53c3-8cee-e1ab2244ffd2', 'DE', 'Küche · kleiner Tisch', 'Erde/Rinde und Untersetzer prüfen, bei Bedarf gießen', 'Nur gießen, wenn auch die untere Schicht trocken ist', NULL),
('e844a899-d2ff-53c3-8cee-e1ab2244ffd2', 'RU', 'Кухня · малый стол', 'Проверить грунт/кору и поддон. При необходимости полить', 'Полить, только если нижний слой тоже сух', NULL);
