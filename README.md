# Clase de Pruebas Automatizadas con Playwright

En esta práctica aprenderemos a crear, grabar y ejecutar pruebas automatizadas con **Playwright** sobre una aplicación web desplegada en Render.  
Además, exploraremos el patrón de pruebas **Arrange – Act – Assert** y cómo aplicarlo en nuestras pruebas end-to-end.

---

##  Sitio de Pruebas

Antes de iniciar, abre el siguiente sitio web (puede tardar un par de minutos en cargar completamente):

[https://skill-actions-1025-node-app-latest.onrender.com/](https://skill-actions-1025-node-app-latest.onrender.com/)
---
recuerda que se tiene que instalar los paquetes de node, estamos usando la version v22.20.0
```bash 
node -v
# v22.20.0
npm i
```
## Paso 1: Crear archivo de pruebas

Crea un archivo llamado `tests.spec.ts` en tu proyecto Playwright e incluye las pruebas iniciales:

```ts
import { test, expect } from '@playwright/test';

test('prueba solicitar consulta', async ({ page }) => {

});

test('prueba seleccionar servicios', async ({ page }) => {

});

test('prueba contacto', async ({ page }) => {

});
```

## Paso 2: Instalar el plugin de Playwright para VS Code

Abre Visual Studio Code.

Dirígete a la pestaña de Extensiones (Ctrl+Shift+X).

Busca Playwright Test for VSCode.

Instálalo y reinicia el editor.

Este plugin te permitirá grabar pruebas, ejecutar tests directamente desde VS Code y visualizar los resultados.

## Paso 3: Patrón de diseño Arrange – Act – Assert

| Fase                    | Descripción                                                                                                                                                                                                     |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Arrange (Organizar)** | Configura el entorno para la prueba. Puede incluir datos de prueba, inicialización de variables o llamadas a `beforeEach` / `beforeAll`.                                                                        |
| **Act (Actuar)**        | Realiza las acciones necesarias: clics, llenado de formularios, navegación, etc. Ejemplos: `click()`, `fill()`, `hover()`, `press()`.                                                                           |
| **Assert (Afirmar)**    | Valida que el resultado sea el esperado. Playwright usa aserciones *web-first*, es decir, espera que los elementos estén listos antes de verificar. Ejemplo: `expect(locator).toContainText('texto esperado')`. |



## Paso 4: Grabar las pruebas con Playwright Codegen

Ejecuta el comando para abrir el grabador de acciones:
```bash
npx playwright codegen https://skill-actions-1025-node-app-latest.onrender.com/
```

Luego graba las tres pruebas indicadas.
El resultado final será el siguiente:
```ts
import { test, expect } from '@playwright/test';

test('prueba solicitar consulta', async ({ page }) => {
  await page.goto('https://skill-actions-1025-node-app-latest.onrender.com/');
  await page.getByRole('button', { name: 'Solicitar Consulta' }).click();
  await expect(page.locator('#contacto')).toContainText('Hablemos de su Proyecto');
});

test('prueba seleccionar servicios', async ({ page }) => {
  await page.goto('https://skill-actions-1025-node-app-latest.onrender.com/');
  await page.getByRole('button', { name: 'Servicios' }).click();
  await expect(page.locator('#servicios')).toContainText('Estrategia Personalizada');
  await expect(page.locator('#servicios')).toContainText('Equipo Experto');
});

test('prueba contacto', async ({ page }) => {
  await page.goto('https://skill-actions-1025-node-app-latest.onrender.com/');
  await page.getByRole('button', { name: 'Contacto' }).click();
  await page.getByRole('textbox', { name: 'Nombre Completo' }).fill('jhon doe');
  await page.getByRole('textbox', { name: 'Email' }).fill('test@test.com');
  await page.getByRole('textbox', { name: 'Teléfono' }).fill('+521234567891');
  await page.getByRole('textbox', { name: 'Mensaje' }).fill('un proyecto');
  await page.getByRole('button', { name: 'Enviar Mensaje' }).click();
});
```

## Paso 5: Ejecutar las pruebas

En la terminal del proyecto, ejecuta:
```bash
npx playwright test
```

Esto iniciará las pruebas y mostrará los resultados en la consola.

## Paso 6: Ver el reporte de resultados

Después de ejecutar las pruebas, abre el reporte visual con:
```bash
npx playwright show-report
```

Se abrirá una ventana en tu navegador mostrando los resultados detallados, tiempos de ejecución, capturas de pantalla y trazas.