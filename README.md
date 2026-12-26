cd ~/Documents/cypress-cinema
cat > README.md << 'EOF'
# Тесты для кинотеатра «Идём в кино»

Моё дз по Cypress и Jenkins. Тестирую вот этот сайт: http://qamid.tmweb.ru

## Как поставить

    npm install

## Как запустить

    npm run cy:open               # с окошком, чтобы посмотреть глазами
    npm run cy:run                # всё сразу в терминале
    npm run cy:run:chrome         # в Chrome
    npm run cy:run:firefox        # в Firefox
    npm run cy:run:edge           # в Edge

## Параллельно

Сначала нужно задать `CYPRESS_RECORD_KEY`, без него не заработает.

    npm run cy:parallel           # два Chrome делят тесты между собой
    npm run cy:parallel:browsers  # Chrome и Firefox гоняют всё одновременно
    npm run cy:parallel:folders   # client в одном потоке, admin в другом

## Jenkins

Обычный Freestyle-проект. Выбираю в параметре `browser_script` нужный запуск, жму «Собрать», и всё.

## Что где лежит

- `cypress/e2e/client`: то, что видит зритель
- `cypress/e2e/admin`: админка
- `cypress/fixtures`: селекторы и данные
- `scripts/parallel.js`: запускает потоки параллельно
EOF