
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