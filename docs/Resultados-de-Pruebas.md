# Resultados de Pruebas Automatizadas

## Proyecto
Banking QA Automation - Playwright

## Módulo: Autenticación

### AUTH-001 - Inicio de sesión con credenciales válidas

- **Estado:** PASS
- **Usuario:** demo
- **Resultado esperado:** acceso exitoso al panel Overview.
- **Resultado obtenido:** redirección correcta a Overview y visualización del encabezado.
- **Herramienta:** Playwright Test
- **Navegador:** Chromium
- **Tiempo de ejecución:** 1,2 segundos.

### Conclusión

La prueba automatizada AUTH-001 finalizó satisfactoriamente. Se verificó el inicio de sesión con credenciales válidas y el acceso al panel principal de la aplicación bancaria e-Bank.

### AUTH-002 - Inicio de sesión con credenciales inválidas

- **Estado:** PASS
- **Usuario:** usuario_invalido
- **Contraseña:** clave_incorrecta
- **Resultado esperado:** mostrar el mensaje "Invalid username or password." y permanecer en Login.
- **Resultado obtenido:** mensaje de error visualizado correctamente y acceso a Overview bloqueado.
- **Herramienta:** Playwright Test
- **Navegador:** Chromium

### AUTH-003 - Inicio de sesión con campos vacíos

- **Estado:** PASS
- **Usuario:** vacío
- **Contraseña:** vacía
- **Resultado esperado:** mostrar el mensaje "Invalid username or password." y permanecer en Login.
- **Resultado obtenido:** mensaje de error visualizado correctamente y acceso a Overview bloqueado.
- **Herramienta:** Playwright Test
- **Navegador:** Chromium

---

## Módulo: Navegación

### NAV-001 - Acceso a Overview sin autenticación

- **Estado:** PASS
- **Precondición:** usuario sin sesión autenticada.
- **Resultado esperado:** redirección automática a Login al intentar acceder a Overview.
- **Resultado obtenido:** la aplicación redirigió correctamente a Login y mostró el campo de usuario.
- **Herramienta:** Playwright Test
- **Navegador:** Chromium
- **Tiempo de ejecución:** 902 ms.

### Conclusión

La prueba automatizada NAV-001 finalizó satisfactoriamente. Se verificó que la aplicación bancaria e-Bank impide el acceso directo al panel Overview cuando no existe una sesión autenticada.

### NAV-002 - Acceso a Login con sesión autenticada

- **Estado:** PASS
- **Usuario:** demo
- **Precondición:** sesión autenticada correctamente.
- **Resultado esperado:** redirección automática a Overview al intentar acceder a Login.
- **Resultado obtenido:** la aplicación redirigió correctamente a Overview y mostró el encabezado correspondiente.
- **Herramienta:** Playwright Test
- **Navegador:** Chromium
- **Tiempo de ejecución:** 882 ms.

### Conclusión

La prueba automatizada NAV-002 finalizó satisfactoriamente. Se verificó que la aplicación impide el acceso a Login cuando existe una sesión autenticada.

---

## Módulo: Pagos

### PAY-001 - Realizar un pago válido

- **Estado:** PASS
- **Usuario:** demo
- **Destinatario:** jose
- **Importe:** €50.00
- **Resultado esperado:** completar el formulario de pago, verificar el resumen, confirmar la operación, introducir el código SMS de demostración y visualizar la confirmación del pago.
- **Resultado obtenido:** el pago fue completado y firmado correctamente. La aplicación mostró el mensaje de confirmación y los datos del destinatario y del importe.
- **Herramienta:** Playwright Test
- **Navegador:** Chromium
- **Tiempo de ejecución:** 2,7 segundos.

### Conclusión

La prueba automatizada PAY-001 finalizó satisfactoriamente. Se verificó el flujo completo de realización y firma de un pago válido, incluyendo la validación de los datos ingresados, la revisión del resumen y la confirmación final de la operación.

---

## Módulo: Cuentas

### ACC-001 - Consultar información de la cuenta

- **Estado:** PASS
- **Usuario:** demo
- **Precondición:** usuario autenticado correctamente.
- **Resultado esperado:** visualizar el IBAN y el saldo actual de la cuenta en la pantalla Overview.
- **Resultado obtenido:** se visualizaron correctamente la pantalla Overview, el IBAN y el saldo actual de la cuenta.
- **Herramienta:** Playwright Test
- **Navegador:** Chromium
- **Tiempo de ejecución:** 1,8 segundos.

### Conclusión

La prueba automatizada ACC-001 finalizó satisfactoriamente. Se verificó que un usuario autenticado puede consultar la información principal de su cuenta bancaria, incluyendo el IBAN y el saldo disponible.

### ACC-002 - Consultar movimientos bancarios

- **Estado:** PASS
- **Usuario:** demo
- **Precondición:** usuario autenticado correctamente.
- **Resultado esperado:** visualizar la tabla de movimientos bancarios con registros que incluyan fecha, beneficiario, categoría e importe.
- **Resultado obtenido:** la tabla se visualizó correctamente con 10 movimientos iniciales. Se verificó la estructura de cuatro columnas y el primer movimiento correspondiente al salario de Acme Corp.
- **Herramienta:** Playwright Test
- **Navegador:** Chromium
- **Tiempo de ejecución:** 1,8 segundos.

### Conclusión

La prueba automatizada ACC-002 finalizó satisfactoriamente. Se verificó que el usuario autenticado puede consultar los movimientos bancarios de su cuenta y visualizar correctamente la información de cada registro.
### ACC-003 - Cambiar la cantidad de movimientos visualizados

- **Estado:** PASS
- **Usuario:** demo
- **Precondición:** usuario autenticado correctamente.
- **Resultado esperado:** permitir modificar la cantidad de movimientos mostrados en el extracto bancario.
- **Resultado obtenido:** se modificó el límite de 10 a 5 movimientos y la tabla se actualizó correctamente, mostrando exactamente 5 registros.
- **Herramienta:** Playwright Test
- **Navegador:** Chromium
- **Tiempo de ejecución:** 1,8 segundos.

### Conclusión

La prueba automatizada ACC-003 finalizó satisfactoriamente. Se verificó que el usuario puede modificar la cantidad de movimientos visualizados en el extracto bancario.
### ACC-004 - Exportar extracto bancario a PDF

- **Estado:** PASS
- **Usuario:** demo
- **Precondición:** usuario autenticado correctamente.
- **Resultado esperado:** permitir descargar el extracto bancario en formato PDF.
- **Resultado obtenido:** se ejecutó la exportación y Playwright detectó correctamente la descarga del archivo con el nombre esperado `statement-AAAA-MM-DD.pdf`.
- **Herramienta:** Playwright Test
- **Navegador:** Chromium
- **Tiempo de ejecución:** 1,9 segundos.

### Conclusión

La prueba automatizada ACC-004 finalizó satisfactoriamente. Se verificó que el usuario autenticado puede exportar su extracto bancario en formato PDF.

### ACC-005 - Exportar extracto bancario a Excel

- **Estado:** PASS
- **Resultado esperado:** descarga exitosa del extracto bancario en formato Excel (.xlsx).
- **Resultado obtenido:** Playwright detectó la descarga correctamente y verificó que el nombre del archivo respetara el formato `statement-AAAA-MM-DD.xlsx`.
- **Herramienta:** Playwright Test
- **Tiempo de ejecución:** 1,3 segundos.
- **Observaciones:** se verificó la descarga y el nombre del archivo. No se validó el contenido interno del Excel.

### ACC-006 - Validar contenido del extracto bancario Excel

- **Estado:** PASS
- **Resultado esperado:** verificar la estructura y los datos del archivo Excel exportado.
- **Resultado obtenido:** se verificó la existencia de las hojas Statement y Meta, los encabezados de movimientos, la presencia de movimientos bancarios, el titular Demo User y el IBAN completo.
- **Herramienta:** Playwright Test
- **Tiempo de ejecución:** 1,2 segundos.
- **Observaciones:** se inspeccionó directamente el contenido XML interno del archivo XLSX, sin incorporar dependencias externas.
**Conclusión:**

La prueba ACC-006 finalizó satisfactoriamente. Se comprobó que la aplicación genera un archivo Excel válido en cuanto a su estructura y contenido, incluyendo las hojas de movimientos bancarios y metadatos de la cuenta. También se verificó la presencia de movimientos, los encabezados correspondientes, el titular y el IBAN.

La automatización permite detectar posibles errores en la generación del extracto, más allá de comprobar únicamente que el archivo se descargue correctamente.