# Pipeline CI/CD con GitHub Actions: calculadora de IVA

Aplicación sencilla en Node.js (cálculo del precio con IVA) con un pipeline CI/CD que se ejecuta automáticamente en cada `push` a `main` y pasa por tres etapas: **build → test → deploy**.

## Estructura

```
.github/
  workflows/ci-cd.yml           # Workflow del pipeline
  actions/setup-app/action.yml  # Acción compuesta reutilizable (Node.js + npm ci)
  dependabot.yml                # Actualización de acciones y dependencias
src/                            # Código de la aplicación
test/                           # Tests (se ejecutan contra el artefacto dist/)
scripts/build.js                # Genera el artefacto dist/ identificado por el SHA del commit
```

## Ejecución en local

```bash
npm ci
npm run lint
npm run build
npm test
node dist/index.js 100 general   # Base: 100.00 | IVA general (21 %): 21.00 | Total: 121.00
```

## Pipeline

| Job | Depende de | Qué hace |
|---|---|---|
| **Build** | - | Checkout, Node.js 24 y `npm ci` (acción compuesta), lint, build y publicación del artefacto `app-<sha7>` |
| **Test** | Build | Descarga el artefacto y ejecuta los tests contra él |
| **Deploy** | Build, Test | En el environment `production`: descarga el artefacto, comprueba que corresponde al commit, lo despliega y hace una prueba de humo |

Principios aplicados: permisos mínimos (`contents: read`), concurrencia sin cancelar despliegues, build inmutable (se construye una vez y se despliega el mismo artefacto), acciones fijadas por SHA y versiones fijadas (Node.js 24, `package-lock.json`).

## Puesta en marcha

1. Crear un repositorio vacío en GitHub y subir este código a la rama `main`.
2. El primer `push` lanza el workflow. El environment `production` se crea automáticamente en la primera ejecución (opcional: añadir revisores en **Settings → Environments → production** para exigir aprobación antes del deploy).
3. Ver la ejecución en la pestaña **Actions**.