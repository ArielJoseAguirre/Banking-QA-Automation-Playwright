import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AccountPage } from '../../pages/AccountPage';
import { readFile } from 'node:fs/promises';
import { inflateRawSync } from 'node:zlib';

function leerArchivoZip(zip: Buffer, nombreArchivo: string): Buffer {
  let posicionFin = -1;

  // Buscar el final del directorio ZIP.
  for (let i = zip.length - 22; i >= Math.max(0, zip.length - 65557); i--) {
    if (zip.readUInt32LE(i) === 0x06054b50) {
      posicionFin = i;
      break;
    }
  }

  if (posicionFin === -1) {
    throw new Error('No se encontró el directorio ZIP');
  }

  const cantidadEntradas = zip.readUInt16LE(posicionFin + 10);
  const inicioDirectorio = zip.readUInt32LE(posicionFin + 16);

  let posicion = inicioDirectorio;

  for (let i = 0; i < cantidadEntradas; i++) {
    if (zip.readUInt32LE(posicion) !== 0x02014b50) {
      throw new Error('Directorio ZIP inválido');
    }

    const metodo = zip.readUInt16LE(posicion + 10);
    const tamanoComprimido = zip.readUInt32LE(posicion + 20);
    const longitudNombre = zip.readUInt16LE(posicion + 28);
    const longitudExtra = zip.readUInt16LE(posicion + 30);
    const longitudComentario = zip.readUInt16LE(posicion + 32);
    const offsetLocal = zip.readUInt32LE(posicion + 42);

    const nombre = zip.toString(
      'utf8',
      posicion + 46,
      posicion + 46 + longitudNombre
    );

    if (nombre === nombreArchivo) {
      const longitudNombreLocal = zip.readUInt16LE(offsetLocal + 26);
      const longitudExtraLocal = zip.readUInt16LE(offsetLocal + 28);

      const inicioDatos =
        offsetLocal + 30 + longitudNombreLocal + longitudExtraLocal;

      const datosComprimidos = zip.subarray(
        inicioDatos,
        inicioDatos + tamanoComprimido
      );

      if (metodo === 0) return datosComprimidos;
      if (metodo === 8) return inflateRawSync(datosComprimidos);

      throw new Error(`Método de compresión no soportado: ${metodo}`);
    }

    posicion += 46 + longitudNombre + longitudExtra + longitudComentario;
  }

  throw new Error(`No se encontró ${nombreArchivo} dentro del Excel`);
}

test('ACC-006 - Validar contenido del extracto bancario Excel', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);

  await loginPage.abrir();
  await loginPage.ingresar('demo', 'demo123');

  await expect(page).toHaveURL(/overview/);
  await accountPage.abrir();

  await expect(accountPage.botonExportarExcel).toBeVisible();

  const descarga = page.waitForEvent('download');
  await accountPage.exportarExcel();

  const archivo = await descarga;
  expect(archivo.suggestedFilename()).toMatch(
    /^statement-\d{4}-\d{2}-\d{2}\.xlsx$/
  );

  const rutaArchivo = await archivo.path();
  expect(rutaArchivo).not.toBeNull();

  const contenidoExcel = await readFile(rutaArchivo!);

  const libro = leerArchivoZip(contenidoExcel, 'xl/workbook.xml');
  const hojaMovimientos = leerArchivoZip(
  contenidoExcel,
  'xl/worksheets/sheet1.xml'
);

const hojaMeta = leerArchivoZip(
  contenidoExcel,
  'xl/worksheets/sheet2.xml'
);

const xmlLibro = libro.toString('utf8');
const xmlMovimientos = hojaMovimientos.toString('utf8');
const xmlMeta = hojaMeta.toString('utf8');
const filasMovimientos = xmlMovimientos.match(/<row\b/g) ?? [];

expect(filasMovimientos.length).toBeGreaterThan(1);

 expect(xmlMovimientos).toContain('Date');
expect(xmlMovimientos).toContain('Payee');
expect(xmlMovimientos).toContain('Category');
expect(xmlMovimientos).toContain('Amount');

expect(xmlMeta).toContain('Account holder');
expect(xmlMeta).toContain('EE38 2200 2210 2014 5685');
expect(xmlMeta).toContain('Generated');
expect(xmlMeta).toContain('Demo User');
expect(xmlMeta).toContain('EE');
});
