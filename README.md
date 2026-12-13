# I Rally & Concentración Histórica Classic Motor (DIW-T1)

Plataforma web oficial desarrollada en Angular para la asociación **Classic Motor Club**, diseñada bajo una estética clásica y técnica (British Racing Green, burdeos, cuero y cromo).

## Enlaces del Proyecto

- **Repositorio Público (GitHub):** [(https://github.com/mariomartinezcastro-ops/classic-motor-rally.git)]
- **Aplicación en Producción:** [(https://classic-motor-rally-nine.vercel.app/)]

## Arquitectura y Características Técnicas

- **Framework:** Angular (exclusivamente *Standalone Components* y enrutado nativo mediante `provideRouter`).
- **Estado Reactivo:** Gestión del catálogo filtrable, ficha técnica modal e inscripción dinámica mediante *Angular Signals* (`signal` y `computed`) y servicio compartido (`VehicleService`) alimentado por JSON local (`src/app/data/vehicles.json`).
- **Estilos:** SCSS modular con tokens centralizados en `src/styles/_variables.scss`, maquetación propia con Flexbox y CSS Grid, y metodología BEM pura (máximo 3 niveles de anidamiento).
- **Responsive y Accesibilidad:** Diseño *Mobile-First* verificado en `375px`, `768px` y `1440px`, HTML5 semántico, atributo `lang="es"`, textos alternativos `alt` descriptivos e indicador `:focus-visible`.
- **Guía de Estilo:** Disponible en la ruta `/guia-estilo` desde la navegación principal.

## Declaración de Uso de Herramientas de Apoyo e Inteligencia Artificial

- **Herramientas consultadas:** Gemini.
- **Áreas donde prestó asistencia:** Usada para la paleta de colores, la tipogradia, las escalas y los estilos. También para ayudarme con los archivos.
- **Validaciones realizadas:** Todos los archivos han sido revisados y cualquier cosa que ha hecho la IA ha sido entendida y tambien se ha revisado que se hayan cumplido todos los requisitos.

> «El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».