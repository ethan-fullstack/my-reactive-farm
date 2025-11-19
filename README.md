# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Actividad 3 — Mejoras al formulario

### Mejora 1: Validaciones en tiempo real
Se agregaron validaciones para:
- Nombre con mínimo 2 caracteres
- Edad mayor o igual a 0
- Peso mayor a 0

Ahora el usuario ve los errores inmediatamente debajo del input, sin esperar a enviar el formulario.
Esto mejora la experiencia porque evita intentar enviar datos inválidos.

### Mejora 2: Mensaje de éxito automático
Después de enviar correctamente el formulario, aparece un mensaje verde que dice:
“Animal added successfully!”

El mensaje desaparece automáticamente después de 2 segundos.
Esto le da retroalimentación clara al usuario sobre su acción.
