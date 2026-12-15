import { listMessages } from './listMessages'
import { detailMessages } from './detailMessages'
import { editorMessages } from './editorMessages'
import { imageMessages } from './imageMessages'
import { authMessages } from './authMessages'
import { accountMessages } from './accountMessages'
import { dashboardMessages } from './dashboardMessages'
import { mdMessages } from './mdMessages'
import { historyMessages } from './historyMessages'
import { artMessages } from './artMessages'
import { beerMessages } from './beerMessages'
import { plantMessages } from './plantMessages'
import { englishMessages } from './englishMessages'
export type UiLanguage = 'en' | 'de' | 'ru'

const en = {
  ...listMessages.en,
  ...detailMessages.en,
  ...editorMessages.en,
  ...imageMessages.en,
  ...authMessages.en,
  ...accountMessages.en,
  ...dashboardMessages.en,
  ...mdMessages.en,
  ...historyMessages.en,
  ...artMessages.en,
  ...beerMessages.en,
  ...plantMessages.en,
  ...englishMessages.en,
  skip: 'Skip to content',
  nav: 'Main navigation',
  menu: 'Menu',
  definitions: 'Definitions',
  create: 'New definition',
  detail: 'Definition details',
  edit: 'Edit definition',
  uiLanguage: 'Interface language',
  footer: 'IT knowledge in English, German, and Russian.',
  homeTitle: 'A home for your IT knowledge',
  homeIntro:
    'Definitions, explanations, images, and examples in English, German, and Russian.',
  contentLanguages: 'Content languages',
  foundation:
    'Frontend foundation. The definition list, editing forms, and backend connection will be added in the next development groups.',
  preview: 'Navigation preview',
  requestedId: 'Requested definition ID:',
  createPlaceholder:
    'The creation form will be added in a later group. Nothing can be saved yet.',
  detailPlaceholder:
    'Definition content is not loaded yet. This page does not confirm that the requested definition exists.',
  contentPlaceholder:
    'Titles, text, images, and examples in English, German, and Russian will be connected later.',
  back: 'Back to definitions',
  editPreview: 'Open edit preview',
  detailPreview: 'Open detail preview',
  notFound: 'Page not found',
  notFoundText: 'This address does not match a page in Magpie.',
  errorGeneric: 'The request could not be completed. Please try again.',
  errorValidation: 'Check the highlighted fields.',
  errorField: 'Check this field.',
  errorMalformed: 'The request has an invalid format.',
  errorElementMissing: 'This definition was not found.',
  errorImageMissing: 'This image was not found.',
  errorMdFileMissing: 'This file was not found.',
  errorHistoryArticleMissing: 'This article was not found.',
  errorArtPictureMissing: 'This picture was not found.',
  errorBeerMissing: 'This beer was not found.',
  errorPlantMissing: 'This plant was not found.',
  errorEnglishWordMissing: 'This word was not found.',
  errorPlantCareEntryMissing: 'This calendar entry was not found.',
  errorPlantNumberTaken: 'Another plant already has this number.',
  errorImage: 'Choose a valid JPEG, PNG, or WebP image.',
  errorSlug: 'Another definition already uses this title.',
  errorOrder: 'This image position is already in use.',
  errorImageLimit: 'A definition holds at most 5 images.',
  errorConflict:
    'The request conflicts with existing data. Refresh and try again.',
  errorUpload:
    'The uploaded file is too large. The maximum image size is 10 MiB.',
  errorStorage: 'The image could not be stored or loaded. Please try again.',
  errorServer: 'The server encountered an error. Please try again later.',
  errorNetwork: 'Unable to reach the API. Check your connection and backend.',
  errorResponse: 'The API returned an unexpected response.',
}
export type MessageKey = keyof typeof en
export type Messages = Record<MessageKey, string>

export const messages: Record<UiLanguage, Messages> = {
  en,
  de: {
    ...listMessages.de,
    ...detailMessages.de,
    ...editorMessages.de,
    ...imageMessages.de,
    ...authMessages.de,
    ...accountMessages.de,
    ...dashboardMessages.de,
    ...mdMessages.de,
    ...historyMessages.de,
    ...artMessages.de,
    ...beerMessages.de,
    ...plantMessages.de,
    ...englishMessages.de,
    skip: 'Zum Inhalt springen',
    nav: 'Hauptnavigation',
    menu: 'Menü',
    definitions: 'Begriffe',
    create: 'Neuer Begriff',
    detail: 'Begriffsdetails',
    edit: 'Begriff bearbeiten',
    uiLanguage: 'Sprache der Oberfläche',
    footer: 'IT-Wissen auf Englisch, Deutsch und Russisch.',
    homeTitle: 'Ein Ort für dein IT-Wissen',
    homeIntro:
      'Definitionen, Erklärungen, Bilder und Beispiele auf Englisch, Deutsch und Russisch.',
    contentLanguages: 'Inhaltssprachen',
    foundation:
      'Frontend-Grundgerüst. Die Begriffsliste, Bearbeitungsformulare und Backend-Anbindung folgen in den nächsten Entwicklungsgruppen.',
    preview: 'Navigationsvorschau',
    requestedId: 'Angeforderte Begriffs-ID:',
    createPlaceholder:
      'Das Formular zum Erstellen folgt in einer späteren Gruppe. Es kann noch nichts gespeichert werden.',
    detailPlaceholder:
      'Die Begriffsinhalte sind noch nicht geladen. Diese Seite bestätigt nicht, dass der angeforderte Begriff existiert.',
    contentPlaceholder:
      'Titel, Texte, Bilder und Beispiele auf Englisch, Deutsch und Russisch werden später angebunden.',
    back: 'Zurück zu den Begriffen',
    editPreview: 'Bearbeitungsvorschau öffnen',
    detailPreview: 'Detailvorschau öffnen',
    notFound: 'Seite nicht gefunden',
    notFoundText: 'Unter dieser Adresse gibt es keine Seite in Magpie.',
    errorGeneric:
      'Die Anfrage konnte nicht abgeschlossen werden. Bitte versuche es erneut.',
    errorValidation: 'Prüfe die markierten Felder.',
    errorField: 'Prüfe dieses Feld.',
    errorMalformed: 'Die Anfrage hat ein ungültiges Format.',
    errorElementMissing: 'Dieser Begriff wurde nicht gefunden.',
    errorImageMissing: 'Dieses Bild wurde nicht gefunden.',
    errorMdFileMissing: 'Diese Datei wurde nicht gefunden.',
    errorHistoryArticleMissing: 'Dieser Artikel wurde nicht gefunden.',
    errorArtPictureMissing: 'Dieses Bild wurde nicht gefunden.',
    errorBeerMissing: 'Dieses Bier wurde nicht gefunden.',
    errorPlantMissing: 'Diese Pflanze wurde nicht gefunden.',
    errorEnglishWordMissing: 'Dieses Wort wurde nicht gefunden.',
    errorPlantCareEntryMissing: 'Dieser Kalendereintrag wurde nicht gefunden.',
    errorPlantNumberTaken: 'Eine andere Pflanze hat bereits diese Nummer.',
    errorImage: 'Wähle ein gültiges JPEG-, PNG- oder WebP-Bild.',
    errorSlug: 'Eine andere Definition verwendet diesen Titel bereits.',
    errorOrder: 'Diese Bildposition wird bereits verwendet.',
    errorImageLimit: 'Eine Definition fasst höchstens 5 Bilder.',
    errorConflict:
      'Die Anfrage steht im Konflikt mit vorhandenen Daten. Aktualisiere die Seite und versuche es erneut.',
    errorUpload:
      'Die hochgeladene Datei ist zu groß. Die maximale Bildgröße beträgt 10 MiB.',
    errorStorage:
      'Das Bild konnte nicht gespeichert oder geladen werden. Bitte versuche es erneut.',
    errorServer:
      'Auf dem Server ist ein Fehler aufgetreten. Bitte versuche es später erneut.',
    errorNetwork:
      'Die API ist nicht erreichbar. Prüfe deine Verbindung und das Backend.',
    errorResponse: 'Die API hat eine unerwartete Antwort zurückgegeben.',
  },
  ru: {
    ...listMessages.ru,
    ...detailMessages.ru,
    ...editorMessages.ru,
    ...imageMessages.ru,
    ...authMessages.ru,
    ...accountMessages.ru,
    ...dashboardMessages.ru,
    ...mdMessages.ru,
    ...historyMessages.ru,
    ...artMessages.ru,
    ...beerMessages.ru,
    ...plantMessages.ru,
    ...englishMessages.ru,
    skip: 'Перейти к содержимому',
    nav: 'Основная навигация',
    menu: 'Меню',
    definitions: 'Термины',
    create: 'Новый термин',
    detail: 'Подробности термина',
    edit: 'Редактировать термин',
    uiLanguage: 'Язык интерфейса',
    footer: 'Знания об ИТ на английском, немецком и русском языках.',
    homeTitle: 'Место для твоих знаний об ИТ',
    homeIntro:
      'Определения, объяснения, изображения и примеры на английском, немецком и русском языках.',
    contentLanguages: 'Языки содержимого',
    foundation:
      'Основа интерфейса. Список терминов, формы редактирования и подключение к серверу появятся на следующих этапах разработки.',
    preview: 'Предпросмотр навигации',
    requestedId: 'Запрошенный ID термина:',
    createPlaceholder:
      'Форма создания появится на следующем этапе. Пока ничего нельзя сохранить.',
    detailPlaceholder:
      'Содержимое термина ещё не загружено. Эта страница не подтверждает, что запрошенный термин существует.',
    contentPlaceholder:
      'Заголовки, тексты, изображения и примеры на английском, немецком и русском языках будут подключены позже.',
    back: 'Назад к терминам',
    editPreview: 'Открыть предпросмотр редактирования',
    detailPreview: 'Открыть предпросмотр подробностей',
    notFound: 'Страница не найдена',
    notFoundText: 'По этому адресу нет страницы в Magpie.',
    errorGeneric: 'Не удалось выполнить запрос. Попробуй ещё раз.',
    errorValidation: 'Проверь отмеченные поля.',
    errorField: 'Проверь это поле.',
    errorMalformed: 'Неверный формат запроса.',
    errorElementMissing: 'Этот термин не найден.',
    errorImageMissing: 'Это изображение не найдено.',
    errorMdFileMissing: 'Этот файл не найден.',
    errorHistoryArticleMissing: 'Эта статья не найдена.',
    errorArtPictureMissing: 'Эта картина не найдена.',
    errorBeerMissing: 'Это пиво не найдено.',
    errorPlantMissing: 'Это растение не найдено.',
    errorEnglishWordMissing: 'Это слово не найдено.',
    errorPlantCareEntryMissing: 'Эта запись календаря не найдена.',
    errorPlantNumberTaken: 'У другого растения уже есть этот номер.',
    errorImage: 'Выбери корректное изображение JPEG, PNG или WebP.',
    errorSlug: 'Этот заголовок уже используется другим определением.',
    errorOrder: 'Эта позиция изображения уже занята.',
    errorImageLimit: 'У определения может быть не более 5 изображений.',
    errorConflict:
      'Запрос противоречит существующим данным. Обнови страницу и попробуй ещё раз.',
    errorUpload:
      'Загруженный файл слишком большой. Максимальный размер изображения — 10 МиБ.',
    errorStorage:
      'Не удалось сохранить или загрузить изображение. Попробуй ещё раз.',
    errorServer: 'На сервере произошла ошибка. Попробуй позже.',
    errorNetwork: 'Не удалось подключиться к API. Проверь соединение и сервер.',
    errorResponse: 'API вернул неожиданный ответ.',
  },
}

export function isUiLanguage(value: unknown): value is UiLanguage {
  return value === 'en' || value === 'de' || value === 'ru'
}
