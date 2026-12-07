# Калькуляторы РЭА

Карточки калькуляторов редактируются на страницах сайта: расчёты РЭА — в [`../software-tools.html`](../software-tools.html#calcs), печатные платы и охлаждение — в [`../library-reference.html`](../library-reference.html#pcb), механика джойстика — в [`../hobby-space.html`](../hobby-space.html#project-34), диапазоны IPv4 — в [`../sysadmin-tools.html`](../sysadmin-tools.html#project-20). `../calcs.html` оставлен как перенаправление для старых ссылок.
Калькуляторы не требуют этапа сборки на GitHub Pages. Папка `vendor/` содержит
локальные иллюстрации и библиотеки; лицензии библиотек лежат рядом с файлами.

## Оформление и поддержка

`lv-calculator.css` задаёт палитру и типографику раздела. `lv-calculator.js`
хранит выбор темы для каталога и всех калькуляторов в одном ключе
`lv-calcs-color-scheme`. На страницах с собственной темой атрибут `data-lv-native`
указывает на штатный переключатель: он по-прежнему обновляет графики, но
пользователь видит только общий переключатель.

Внизу страниц используется тот же `<lv-donate>`, что и на остальном сайте.
Его текст, оформление и QR-код лежат в `../assets/`. Блок не выводится при
печати. HTML, скачанный кнопкой калькулятора OPA863, не включает оболочку сайта.

## Исходники

- [OPA863 и TLV9061](https://github.com/wadi-li/mfb-opa863-calculator/tree/ae5fcfe)
- [Murata MLCC](https://github.com/wadi-li/murata-mlcc-calculator/tree/bf01899)
- [Делитель E24 / E6](https://github.com/wadi-li/scientific-voltage-divider-e24-e6/tree/71d31bd):
  HTML из предоставленного комплекта, APK совпадает с опубликованной версией 1.1.
- [Делитель Texas Instruments](https://www.ti.com/download/kbase/volt/volt_div3.htm):
  оригинал; каталог также содержит предоставленные английскую и русскую версии.

Из каталога исключены два дубликата: `JWH6346-kalkuliator.html` после удаления кода
оболочки совпадает с `JWH6346-kalkuliator-buck-i-Type-III-kompensatsii.html`, а
`tps54561.html` идентичен `tps54561advanced.html`.
