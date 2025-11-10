README - Pruebas E2E y API con Cypress

Descripción:
Proyecto con pruebas automatizadas:
1) E2E: flujo de compra en https://www.saucedemo.com (login, agregar 2 productos, checkout).
2) API: pruebas con https://petstore.swagger.io/v2 (crear, obtener, actualizar, buscar por estado, eliminar).

Estructura:
- cypress/e2e: pruebas de interfaz (saucedemo.spec.js)
- cypress/api: pruebas de API (petstore.spec.js)
- cypress/fixtures: datos (users.json, pets.json)
- cypress/support: comandos y configuración
- cypress.config.js: configuración baseUrl y env

Instalación:
1. Abrir terminal en la carpeta del proyecto.
2. Ejecutar: npm install

Ejecución:
- Modo gráfico: npx cypress open
- Modo consola (headless): npx cypress run
- Ejecutar solo E2E: npm run test:e2e
- Ejecutar solo API: npm run test:api
- Ejecutar todo: npm run test:all

Notas:
- Las credenciales y datos están en cypress/fixtures/*.json
- La base URL de la API está en cypress.config.js -> env.petstoreApi
