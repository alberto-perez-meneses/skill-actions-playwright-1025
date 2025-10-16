import { test, expect } from '@playwright/test';

test('prueba solicitar consulta', async ({ page }) => {
await page.goto('https://skill-actions-1025-node-app-latest.onrender.com/');
await page.getByRole('button', { name: 'Solicitar Consulta' }).click();
await expect(page.locator('#contacto')).toContainText('Hablemos de su Proyecto');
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
await page.getByRole('textbox', { name: 'Nombre Completo' }).click();
await page.getByRole('textbox', { name: 'Nombre Completo' }).fill('jhon doe');
await page.getByRole('textbox', { name: 'Email' }).click();
await page.getByRole('textbox', { name: 'Email' }).fill('test@test.com');
await page.getByRole('textbox', { name: 'Teléfono' }).click();
await page.getByRole('textbox', { name: 'Teléfono' }).fill('+521234567891');
await page.getByRole('textbox', { name: 'Mensaje' }).click();
await page.getByRole('textbox', { name: 'Mensaje' }).fill('un proyecto');
await page.getByRole('button', { name: 'Enviar Mensaje' }).click();


});