# Portafolio Juliana

Portafolio personal de Juliana (Técnica en Recursos Humanos, Semillero Quipux y trayectoria deportiva), construido como una aplicación **Angular 22** con **Tailwind CSS 4**.

## Requisitos

- Node.js 20 o superior (probado con Node 24)
- npm

## Forma rápida en Windows

- Haz doble clic en **`iniciar-portafolio.bat`**. Se abre una terminal ejecutando el servidor y el navegador en `http://localhost:4300`.
- Para detenerlo, haz doble clic en **`detener-portafolio.bat`** o cierra la terminal del servidor con `Ctrl + C`.

## Cómo ejecutarlo en localhost

1. Instala las dependencias (solo la primera vez):

   ```bash
   npm install
   ```

2. Inicia el servidor de desarrollo:

   ```bash
   npm start
   ```

3. Abre en el navegador:

   ```
   http://localhost:4300/
   ```

   Si por alguna razón `localhost` no responde, usa directamente:

   ```
   http://127.0.0.1:4300/
   ```

> El puerto **4300** se usa porque el puerto 4200 ya estaba ocupado por otro proyecto Angular (`Portafolio sobre mi/mi-portafolio`). Si ese proyecto no está en ejecución, puedes usar `npx ng serve --port 4200`.
>
> El servidor se inicia con `--host 0.0.0.0` para aceptar conexiones tanto por IPv4 (`127.0.0.1`) como por IPv6, evitando el error de "conexión rechazada" en algunos navegadores de Windows.

El servidor recarga automáticamente los cambios. Para detenerlo usa `Ctrl + C`.

## Otros comandos útiles

```bash
# Compilar para producción (genera la carpeta dist/)
npm run build

# Compilación en modo watch
npm run watch

# Servir y abrir el navegador automáticamente
npx ng serve --open
```

## Estructura del proyecto

```
├── portfolio_juliana_ng.ts   # Archivo original de referencia
├── src/
│   ├── app/
│   │   ├── app.ts            # Componente principal del portafolio
│   │   └── app.config.ts     # Configuración de la aplicación
│   ├── index.html            # HTML raíz + fuente Inter
│   ├── main.ts               # Punto de entrada (bootstrap)
│   └── styles.css            # Tailwind CSS + estilos globales
├── angular.json
├── package.json
└── tsconfig*.json
```

## Funcionalidades

- Secciones: Inicio, Sobre mí, Experiencia, Habilidades, Formación y Contacto.
- Filtro de proyectos por categoría.
- Modal con el detalle de cada proyecto.
- Modo claro pastel / modo noche.
- Menú responsive para móviles.
- Formulario de contacto con validación básica (vista previa local, sin envío real).
