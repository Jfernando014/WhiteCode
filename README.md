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
- **Videoteca de capacitación (`16:9` HD):** **10 cápsulas breves en video panorámico** (31 s a 1 min 48 s en `eds-bellavista/assets/videos/`) con reproductor modal a pantalla completa para ver con claridad cada acción y cifra.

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
    ├── portal.js               # Motor de vistas, visor de capturas, guía PWA y reproductor modal de video
    ├── modules-data.js         # Configuración del instalador, mapa de cápsulas en video y contenido
    └── assets/
        ├── installer/          # 6 capturas reales del instalador Windows y panel de servicios
        ├── screens/            # 16 capturas reales de la aplicación EDS Bellavista
        └── videos/             # 10 cápsulas breves en video panorámico (.mp4 HD)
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

2. **Cápsulas de capacitación en video (`16:9` HD):**
   Cada módulo apunta a su archivo `.mp4` en `eds-bellavista/assets/videos/` (o a una URL de YouTube / Google Drive) en `window.EDS_REEL_VIDEOS`:

   ```js
   window.EDS_REEL_VIDEOS = {
     'pwa-acceso': '',
     'panel-principal': 'assets/videos/panel-principal.mp4',
     'paso-1': 'assets/videos/paso-1.mp4',
     'paso-2': 'assets/videos/paso-2.mp4',
     'paso-3': 'assets/videos/paso-3.mp4',
     'paso-4': 'assets/videos/paso-4.mp4',
     'paso-5': 'assets/videos/paso-5.mp4',
     'paso-6': 'assets/videos/paso-6.mp4',
     'personal-turnos': 'assets/videos/personal-turnos.mp4',
     'resultados-incentivos': 'assets/videos/resultados-incentivos.mp4',
     'configuracion-respaldos': 'assets/videos/config.mp4'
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
