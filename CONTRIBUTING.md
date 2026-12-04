# Cómo trabajamos en AprendeXP

## Reglas del equipo

1. Nadie sube cambios directo a `main`. Todo entra por un pull request.
2. Cada cambio empieza con un issue del tablero.
3. Cada issue tiene su propia rama.
4. Otro integrante revisa el pull request antes de fusionarlo.

## Nombre de las ramas

`feature/<nombre>-<tarea>`, por ejemplo `feature/juan-login-html`

## Mensajes de commit

`<tipo>: <qué cambió> (#<issue>)`, por ejemplo `feat: crear la página de login (#1)`

Tipos: `feat` (algo nuevo), `fix` (corrección), `style` (estilos), `docs` (documentación).

## Quién revisa

| Autor | Revisa |
|---|---|
| Juan Bernal | Darwin González |
| Daniel Erazo | Darwin González |
| Darwin González | Juan Bernal |