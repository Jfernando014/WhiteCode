# WhiteCode — Sitio Oficial y Portal EDS Primax Bellavista

> *¡Pensamos diferente, desarrollamos mejor!* — Popayán, Cauca, Colombia.

Repositorio del sitio web corporativo de **WhiteCode** y del portal interactivo de proyecto, instalación y capacitación de **EDS Primax Bellavista**, publicado directamente en GitHub Pages sin pasos de compilación.

## Enlaces en vivo

- **Sitio oficial de WhiteCode:** https://jfernando014.github.io/WhiteCode/
- **Portal EDS Primax Bellavista (Instalación, PWA y Capacitación):** https://jfernando014.github.io/WhiteCode/eds-bellavista/
- **Repositorio de la aplicación EDS Bellavista:** https://github.com/Jfernando014/GasStationManagment

---

## Qué incluye este repositorio

### 1. Landing corporativa (`index.html`)
- Presentación institucional del equipo **WhiteCode** (Universidad del Cauca, Popayán).
- Servicios de ingeniería de software, arquitectura, aseguramiento de calidad y despliegue.
- Portafolio con enlace directo al caso real **EDS Primax Bellavista**.
- Selector interactivo del equipo con roles, enfoque técnico y stack principal.
- Diseño editorial limpio y totalmente responsivo (escritorio y móvil `390px`).

### 2. Portal interactivo EDS Primax Bellavista (`eds-bellavista/`)
Centro de entrega, puesta en marcha y capacitación para la administración de la estación:
- **El Proyecto:** resumen ejecutivo, arquitectura modular (12 módulos backend Spring Modulith, 13 módulos frontend Angular 21 PWA) y métricas de calidad.
- **Instalación paso a paso en Windows:** recorrido visual con **6 capturas reales** de `GasStationControlSetup.exe`, diálogo UAC, arquitectura local (`C:\Program Files\GasStationControl`, `C:\ProgramData\GasStationControl`, Docker en `:81` y `:8080`) y control de servicios.
- **Instalación de la PWA multi-navegador:** guía interactiva para Chrome/Brave (3 pasos), Microsoft Edge, Android y Safari en iPhone/iPad.
- **Lógica del programa (Capacitación):** 10 módulos documentados con **16 capturas reales** ampliables (Panel principal, Jornada de 6 pasos, Malla de turnos, Alertas, Metas, Rendimiento, Estadísticas, Incentivos, Colores y Respaldos).
- **Videoteca de Reels (`9:16`):** 11 espacios preparados para micro-videos verticales de capacitación (YouTube Shorts, Google Drive, TikTok o `.mp4` local).

---

## Estructura del proyecto

```text
WhiteCode/
├── index.html                  # Landing principal de WhiteCode
├── styles.css                  # Estilos del sitio principal
├── script.js                   # Interactividad (equipo, navegación y animaciones)
├── assets/
│   └── images/                 # Logotipo, fotografía de Popayán y retratos del equipo
└── eds-bellavista/
    ├── index.html              # Entrada del portal EDS Primax Bellavista
    ├── portal.css              # Estilos del portal interactivo
    ├── portal.js               # Motor de vistas, visor de capturas, guía PWA y reproductor 9:16
    ├── modules-data.js         # Configuración del instalador, mapa de Reels y contenido
    └── assets/
        ├── installer/          # 6 capturas reales del instalador Windows y panel de servicios
        └── screens/            # 16 capturas reales de la aplicación EDS Bellavista
```

---

## Previsualización local

El sitio es 100 % estático (**HTML5, CSS3 y JavaScript vanilla**), sin dependencias ni build:

```bash
# Desde la raíz del repositorio
python -m http.server 8000
```

Luego abre en el navegador:
- Sitio principal: `http://localhost:8000/`
- Portal EDS Bellavista: `http://localhost:8000/eds-bellavista/`

---

## Cómo actualizar el instalador o los videos de capacitación

Toda la configuración editable del portal vive en `eds-bellavista/modules-data.js`:

1. **Enlace del instalador (`GasStationControlSetup.exe`):**
   Edita `window.EDS_SITE_CONFIG.installerUrl` con la URL del release final en GitHub Releases (o enlace directo).

2. **Videos verticales de capacitación (`9:16`):**
   Pega la URL de cada cápsula en `window.EDS_REEL_VIDEOS` (soporta YouTube Shorts, Google Drive, TikTok o rutas locales como `assets/videos/paso-1-personal.mp4`):

   ```js
   window.EDS_REEL_VIDEOS = {
     'pwa-acceso': '',
     'panel-principal': '',
     'paso-1': '',
     'paso-2': '',
     'paso-3': '',
     'paso-4': '',
     'paso-5': '',
     'paso-6': '',
     'personal-turnos': '',
     'resultados-incentivos': '',
     'configuracion-respaldos': ''
   };
   ```

Al hacer `git push` a `main`, **GitHub Pages** publica los cambios automáticamente en pocos segundos.

---

## Equipo WhiteCode

| Integrante | Rol |
| :--- | :--- |
| **Juan Fernando Portilla** | Líder del Proyecto · Full Stack |
| **Santiago Hurtado** | Gestor de Calidad · Backend |
| **Javier Solano** | Interventor · Backend & Datos |
| **José Alejandro Rodríguez** | Web Master · Arquitectura |
| **Nicolle Montaño** | Moderadora · Frontend & UX |
| **Nicolás Bambagüe** | Secretario · Estadísticas & DB |
