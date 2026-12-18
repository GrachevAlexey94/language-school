# Сборка карточек (js/cards.js)

- `n5.txt`, `a1.txt` … — темы и русские переводы. Японский: `номер=перевод`, где номер — строка в `src/nX.csv` колоды [Open Anki JLPT](https://github.com/jamsinclair/open-anki-jlpt-decks) (с нуля, без заголовка); `номер:слово=перевод` задаёт своё написание. Английский: `слово=перевод` по списку [CEFR-J](https://github.com/openlanguageprofiles/olp-en-cefrj).
- `@Название 🙂` начинает группу. Скрипт склеивает группы и режет их на темы по 100 слов.
- Запуск: положить CSV колод в `/tmp/dl/jlpt/`, файлы тем в `/tmp/work/cards/` и выполнить `python3 gen.py js/cards.js`.
