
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

