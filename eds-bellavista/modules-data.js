/**
 * WHITECODE — CONFIGURACIÓN Y CONTENIDO DEL PORTAL EDS BELLAVISTA
 *
 * Para actualizar el instalador o agregar los videos tipo Reels / TikTok:
 *   1. Cambia `EDS_SITE_CONFIG.installerUrl` con el enlace directo de GitHub Releases o Google Drive.
 *   2. Pega el enlace de cada video en `EDS_REEL_VIDEOS` (soporta YouTube Shorts, Google Drive,
 *      TikTok o un archivo .mp4 local en `assets/videos/nombre.mp4`).
 */

window.EDS_SITE_CONFIG = {
  version: 'v1.0.0',
  releaseDate: '2026',
  repoUrl: 'https://github.com/Jfernando014/GasStationManagment',
  installerFileName: 'GasStationControlSetup.exe',
  // Cuando publiquen el Release v1.0.0 en GitHub (o enlace de Drive), reemplazar aquí:
  installerUrl: 'https://github.com/Jfernando014/GasStationManagment/releases/latest',
  supportEmail: 'jfportilla@unicauca.edu.co'
};

/**
 * MAPA CENTRALIZADO DE VIDEOS DE CAPACITACIÓN
 * Pega el enlace (o la ruta local) entre comillas para activar automáticamente el reproductor de ese módulo.
 * Ejemplos válidos:
 *   - 'https://www.youtube.com/shorts/XXXXXXXXXXX'
 *   - 'https://drive.google.com/file/d/FILE_ID/view'
 *   - 'assets/videos/paso-1.mp4'
 *
 * Formato: el marco de la cápsula es vertical (9:16), pero los .mp4 horizontales
 * (grabaciones de pantalla) se muestran completos con bandas arriba y abajo.
 * No es necesario recortarlos ni regrabarlos en vertical.
 */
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

window.EDS_PORTAL_GROUPS = [
  {
    id: 'proyecto',
    title: 'El Proyecto',
    items: ['resumen', 'arquitectura', 'equipo-calidad']
  },
  {
    id: 'instalacion-grupo',
    title: 'Instalación · Paso a Paso',
    items: ['instalacion', 'pwa-acceso']
  },
  {
    id: 'logica',
    title: 'Lógica del Programa (Capacitación)',
    items: [
      'panel-principal',
      'paso-1',
      'paso-2',
      'paso-3',
      'paso-4',
      'paso-5',
      'paso-6',
      'personal-turnos',
      'resultados-incentivos',
      'configuracion-respaldos'
    ]
  },
  {
    id: 'videoteca',
    title: 'Videoteca & Validación',
    items: ['galeria-reels', 'soporte']
  }
];

window.EDS_TEAM_MEMBERS = [
  {
    name: 'Juan Fernando Portilla',
    role: 'Líder del Proyecto · Full Stack',
    image: '../assets/images/member_juan_fernando.jpg'
  },
  {
    name: 'Santiago Hurtado',
    role: 'Gestor de Calidad · Backend',
    image: '../assets/images/member_santiago.jpg'
  },
  {
    name: 'Javier Solano',
    role: 'Interventor · Backend & Datos',
    image: '../assets/images/member_solano.jpg'
  },
  {
    name: 'José Alejandro Rodríguez',
    role: 'Web Master · Arquitectura',
    image: '../assets/images/member_jose_rodriguez.jpg'
  },
  {
    name: 'Nicolle Montaño',
    role: 'Moderadora · Frontend & UX',
    image: '../assets/images/member_nicolle.jpg'
  },
  {
    name: 'Nicolás Bambagüe',
    role: 'Secretario · Estadísticas & DB',
    image: '../assets/images/member_nicolas.jpg'
  }
];

window.EDS_ARCH_MODULES = [
  {
    code: 'sales',
    name: 'Ventas, Jornada y Caja',
    desc: 'Orquestador de los 6 pasos, cierres por vendedor, Credibanco/QR/Puntos, caja Dominus, fondo de ahorro y gastos.'
  },
  {
    code: 'inventory',
    name: 'Inventario y Aforo',
    desc: 'Tanques, tablas de aforo (cm → galones), mediciones diarias, variación física, recepciones, alertas y lubricantes.'
  },
  {
    code: 'shifts',
    name: 'Turnos y Malla Mensual',
    desc: 'Catálogo de códigos de turno, rotación automática 2×2, cobertura diaria y gestión de novedades del Paso 1.'
  },
  {
    code: 'workers',
    name: 'Vendedores y Horas Extra',
    desc: 'Registro de isleros titulares/apoyo, horas reales trabajadas por jornada cerrada y planilla quincenal.'
  },
  {
    code: 'incentives',
    name: 'Motor de Incentivos',
    desc: 'Reglas vigentes y programadas por aditivo con historial inmutable y cálculo mensual automático por vendedor.'
  },
  {
    code: 'statistics',
    name: 'Estadísticas y Rendimiento',
    desc: 'Histórico inmutable de ventas por turno, comparativa frente a la estación y ajuste normalizado por turno.'
  },
  {
    code: 'reports',
    name: 'Reportes y Exportación',
    desc: 'Generación directa de libros Excel (.xlsx) operativos y balance ejecutivo en PowerPoint (.pptx).'
  },
  {
    code: 'appearance',
    name: 'Apariencia y Colores',
    desc: 'Paleta personalizable para combustibles, familias de turno y vendedores con validación automática de contraste.'
  },
  {
    code: 'security & backup',
    name: 'Seguridad JWT y Respaldos',
    desc: 'Autenticación stateless JWT con bloqueo por intentos fallidos, copias pg_dump y restauración auditada.'
  }
];

window.EDS_EVENT_LISTENERS = [
  {
    module: 'sales',
    title: 'Fondo de ahorro',
    desc: 'Registra automáticamente el aporte diario vigente ($250.000) de forma idempotente.'
  },
  {
    module: 'workers',
    title: 'Horas trabajadas',
    desc: 'Fija las horas efectivas de cada vendedor con reemplazos y ausencias del Paso 1.'
  },
  {
    module: 'incentives',
    title: 'Ventas de aditivos',
    desc: 'Consolida las unidades de aditivos vendidas por vendedor para el cálculo del mes.'
  },
  {
    module: 'inventory',
    title: 'Alertas de autonomía',
    desc: 'Recalcula los días de autonomía por combustible y abre o escala alertas activas.'
  },
  {
    module: 'statistics',
    title: 'Histórico de turnos',
    desc: 'Guarda instantáneas inmutables de galones y canasta para rendimiento y metas.'
  }
];

window.EDS_CHECKLIST_ITEMS = [
  {
    id: 'chk-install',
    title: '1. Instalación y acceso en red local',
    detail: 'Ejecutar GasStationControlSetup.exe en el PC de oficina, abrir http://localhost:81/ y validar acceso desde la tablet usando el enlace LAN del panel de servicios.'
  },
  {
    id: 'chk-pwa',
    title: '2. Instalación como App (PWA) e inicio de sesión',
    detail: 'Instalar el acceso directo en Chrome/Edge, ingresar como administrador y verificar cambio de contraseña.'
  },
  {
    id: 'chk-step1',
    title: '3. Jornada · Paso 1 (Personal del día)',
    detail: 'Revisar la malla del día, registrar una novedad de prueba si aplica y pulsar Confirmar personal del día.'
  },
  {
    id: 'chk-step2',
    title: '4. Jornada · Paso 2 (Cierre por vendedor y Restablecer)',
    detail: 'Digitar ventas de combustible, medios de pago y aditivos; validar notas en celda, descuadre y botón Restablecer.'
  },
  {
    id: 'chk-step3',
    title: '5. Jornada · Paso 3 (Medios electrónicos)',
    detail: 'Verificar totales de Credibanco (comisión 2,65 %), QR Redeban y Puntos Colombia; completar Paso 3.'
  },
  {
    id: 'chk-step4',
    title: '6. Jornada · Paso 4 (Consolidado y caja contra Dominus)',
    detail: 'Digitar saldo acumulado de Dominus, validar diferencia, revisar fondo de ahorro/gastos y completar Paso 4.'
  },
  {
    id: 'chk-step5',
    title: '7. Jornada · Paso 5 (Medición de tanques e inventario)',
    detail: 'Ingresar alturas con vara en cm, confirmar cálculo por tabla de aforo, variación física, autonomía y stock.'
  },
  {
    id: 'chk-step6',
    title: '8. Jornada · Paso 6 (Cierre definitivo y solo lectura)',
    detail: 'Guardar observación, cerrar la jornada, verificar bloqueo en solo lectura y descargar los 4 Excel del día.'
  },
  {
    id: 'chk-incentives',
    title: '9. Incentivos, Rendimiento y Estadísticas',
    detail: 'Consultar cálculo mensual de incentivos por aditivos, rendimiento frente a la estación y metas de cumplimiento.'
  },
  {
    id: 'chk-backup',
    title: '10. Colores personalizados y copia de seguridad',
    detail: 'Personalizar un color en Configuración › Parámetros › Colores y generar un respaldo manual en Respaldos.'
  }
];

window.EDS_SECTIONS = {
  resumen: {
    id: 'resumen',
    type: 'overview',
    category: 'El Proyecto',
    shortTitle: 'Resumen del Proyecto',
    icon: 'home',
    title: 'EDS Primax Bellavista — Plataforma de Gestión Operativa',
    lead: 'Solución integral diseñada por WhiteCode para transformar el cierre diario en papel de la estación de servicio en un flujo guiado, auditable y en tiempo real desde PC o tablet.'
  },

  arquitectura: {
    id: 'arquitectura',
    type: 'architecture',
    category: 'Ingeniería',
    shortTitle: 'Arquitectura & Stack',
    icon: 'layers',
    title: 'Arquitectura Modular y Bus de Eventos',
    lead: 'Construido como un Monolito Modular con Spring Modulith + Clean Architecture en el backend y Angular 21 PWA (FSD + Atomic Design) en el frontend.'
  },

  'equipo-calidad': {
    id: 'equipo-calidad',
    type: 'team',
    category: 'Gobernanza',
    shortTitle: 'Equipo & Calidad',
    icon: 'users',
    title: 'Equipo WhiteCode y Aseguramiento de Calidad',
    lead: 'Seis estudiantes de Ingeniería de Sistemas (FIET — Universidad del Cauca) ejecutando Scrum, integración continua y más de 2.500 pruebas automatizadas.'
  },

  instalacion: {
    id: 'instalacion',
    type: 'install',
    category: 'Guía Visual · Paso a Paso',
    shortTitle: 'Descarga e Instalación PC',
    icon: 'download',
    title: 'Cómo descargar e instalar el sistema en Windows',
    lead: 'Sigue esta secuencia visual paso a paso para poner en marcha el servidor local de EDS Bellavista en el computador de la oficina usando el instalador oficial.'
  },

  'pwa-acceso': {
    id: 'pwa-acceso',
    type: 'pwa',
    category: 'Guía Visual · Paso a Paso',
    shortTitle: 'Instalar PWA & Acceso',
    icon: 'smartphone',
    title: 'Instalar como aplicación (PWA) y primer ingreso',
    lead: 'Una vez iniciado el servidor local, instala la aplicación en el escritorio o en la tablet de pista para trabajar a pantalla completa con acceso directo.'
  },

  'panel-principal': {
    id: 'panel-principal',
    type: 'module',
    category: 'Capacitación · Inicio',
    reelFilter: 'inicio',
    shortTitle: 'Panel Principal',
    icon: 'grid',
    route: '/',
    title: 'Panel Principal y Navegación Operativa',
    lead: 'Punto de entrada diario del administrador: muestra el estado de la jornada actual, alertas críticas de combustible y accesos directos a todos los módulos.',
    duration: '45 seg',
    whatItDoes: 'Resume de un vistazo el pulso operativo de la estación antes de iniciar el cierre diario, agrupando la navegación en Operación, Personal, Control de combustible, Resultados y Configuración.',
    steps: [
      {
        title: 'Revisa el indicador de Jornada del día',
        desc: 'En el menú lateral y la tarjeta superior sabrás de inmediato si la jornada está Pendiente, Abierta o Cerrada.'
      },
      {
        title: 'Verifica la campana de alertas de autonomía',
        desc: 'Si algún combustible está por debajo del umbral de días configurado, aparece el contador en la barra superior.'
      },
      {
        title: 'Usa el menú lateral plegable en tablet o PC',
        desc: 'Contrae el menú para ganar espacio horizontal al digitar tablas amplias como el cierre por vendedor.'
      }
    ],
    rules: [
      'El sistema es operado únicamente por el Administrador (oficina o tablet); los vendedores nunca inician sesión.',
      'La campana superior actualiza su conteo de alertas automáticamente tras cada medición de tanques o cierre de jornada.'
    ],
    screens: [
      {
        src: 'assets/screens/panel-principal.png',
        label: 'Panel principal',
        caption: 'Vista general de entrada con accesos rápidos, estado de inventario y menú lateral organizado.'
      }
    ],
    storyboard: [
      'Mostrar ingreso tras el login y recorrido rápido de 5 s por el menú lateral.',
      'Señalar el indicador de Jornada del día y la campana de alertas superior.',
      'Contraer y expandir el menú para demostrar cómo se gana espacio en pantalla.',
      'Hacer clic en «Jornada del día» para conectar con el siguiente Reel (Paso 1).'
    ]
  },

  'paso-1': {
    id: 'paso-1',
    type: 'module',
    category: 'Jornada Diaria · Paso 1 de 6',
    reelFilter: 'jornada',
    shortTitle: 'Paso 1 · Personal',
    icon: 'step',
    stepNum: '1',
    route: '/jornada/personal',
    title: 'Paso 1 · Personal del día y novedades',
    lead: 'Confirma quién trabajó realmente en la jornada a partir de la malla mensual, registrando reemplazos, ausencias, cambios o intercambios sin alterar la malla original.',
    duration: '55 seg',
    whatItDoes: 'Carga automáticamente los vendedores programados en la malla del mes y permite registrar novedades puntuales del día. Al confirmar, habilita las columnas exactas de vendedores para el Paso 2 y fija la base para horas trabajadas y estadísticas.',
    steps: [
      {
        title: 'Revisa la lista «Quién trabaja hoy»',
        desc: 'Cada vendedor muestra su rol (Titular o Apoyo), surtidor asignado, código de turno y franja horaria visual.'
      },
      {
        title: 'Registra novedades solo si hubo cambios reales',
        desc: 'Puedes registrar Reemplazo, Ausencia, Cambio de turno o Intercambio indicando el motivo (3 a 255 caracteres).'
      },
      {
        title: 'Pulsa «Confirmar personal del día»',
        desc: 'Guarda las novedades y marca el Paso 1 como completado. Los avisos de cobertura informan pero no bloquean.'
      }
    ],
    rules: [
      'La malla mensual nunca se sobrescribe: las novedades se guardan aparte conservando el código programado y el trabajado.',
      'Debe quedar al menos un vendedor trabajando para poder confirmar el Paso 1.',
      'Al cerrar la jornada (Paso 6), esta confirmación alimenta automáticamente el módulo de Horas Extra y Estadísticas.'
    ],
    screens: [
      {
        src: 'assets/screens/paso1-personal.png',
        label: 'Paso 1 · Personal',
        caption: 'Línea de tiempo visual por vendedor con rol, horario, avisos del día y botón de confirmación.'
      }
    ],
    storyboard: [
      'Abrir Paso 1 y mostrar la barra horaria visual de los vendedores asignados.',
      'Abrir el panel de novedad y explicar los 4 tipos: Reemplazo, Ausencia, Cambio e Intercambio.',
      'Pulsar «Confirmar personal del día» y mostrar el cambio de estado a Confirmado.',
      'Avanzar al Paso 2 mostrando cómo los vendedores confirmados aparecen listos para cierre.'
    ]
  },

  'paso-2': {
    id: 'paso-2',
    type: 'module',
    category: 'Jornada Diaria · Paso 2 de 6',
    reelFilter: 'jornada',
    shortTitle: 'Paso 2 · Vendedores',
    icon: 'step',
    stepNum: '2',
    route: '/jornada/vendedores',
    title: 'Paso 2 · Cierre por vendedor y canasta',
    lead: 'Digitaliza las planillas 289 y tirillas de Dominus por cada vendedor, calcula descuadres al instante, permite notas tipo Excel por celda y soporta restablecimiento seguro.',
    duration: '60 seg',
    whatItDoes: 'Centraliza efectivo, GA, Credibanco, QR, redenciones, galones vendidos por combustible y productos de canasta (lubricantes, aditivos y mercancía varia) para comparar lo entregado contra la tirilla de Dominus.',
    steps: [
      {
        title: 'Digita medios de pago y combustibles por columna',
        desc: 'El color de cada celda distingue qué se digita de la planilla, qué se pega de Dominus y qué calcula el sistema.'
      },
      {
        title: 'Agrega lubricantes o aditivos vendidos',
        desc: 'Usa el buscador del catálogo activo; los productos con categoría ADITIVO alimentan automáticamente los incentivos.'
      },
      {
        title: 'Agrega notas en celda o usa «Restablecer» si necesitas reiniciar',
        desc: 'Haz clic derecho o en la esquina de cualquier celda para dejar una nota aclaratoria. Si te equivocaste en toda la planilla, «Restablecer» limpia la fecha abierta tras confirmar.'
      },
      {
        title: 'Pulsa «Guardar Cierres»',
        desc: 'Evalúa cada vendedor (Cuadra, Sobra o Falta según la tolerancia vigente) y desbloquea los Pasos 3, 4 y 5.'
      }
    ],
    rules: [
      'Total entregado = Efectivo + GA + Credibanco + QR + Redenciones; Descuadre = Total entregado − Tirilla Dominus.',
      'El botón «Valores para Dominus» resume cifras listas para copiar y validar contra el sistema de pista.',
      'Una vez cerrada la jornada en Paso 6, los botones Guardar y Restablecer pasan a modo Solo lectura.'
    ],
    screens: [
      {
        src: 'assets/screens/paso2-vendedores.png',
        label: 'Paso 2 · Cierre por vendedor',
        caption: 'Planilla interactiva por vendedor con indicadores superiores de Dominus, entregado y descuadres.'
      }
    ],
    storyboard: [
      'Mostrar la leyenda de colores (Planilla, Dominus, Calculado) y los indicadores superiores.',
      'Digitar efectivo, Credibanco y galones de un vendedor viendo recalcular el descuadre en vivo.',
      'Mostrar una nota en celda (clic derecho) y señalar el botón «Restablecer» con su confirmación.',
      'Pulsar «Guardar Cierres» y destacar el estado verde de Paso 2 completado.'
    ]
  },

  'paso-3': {
    id: 'paso-3',
    type: 'module',
    category: 'Jornada Diaria · Paso 3 de 6',
    reelFilter: 'jornada',
    shortTitle: 'Paso 3 · Electrónicos',
    icon: 'step',
    stepNum: '3',
    route: '/jornada/electronicos',
    title: 'Paso 3 · Medios electrónicos (Credibanco, QR y Puntos)',
    lead: 'Concilia los comprobantes de datáfono por franquicia, las transacciones QR de Redeban y los totales de Puntos Colombia frente a lo declarado en el Paso 2.',
    duration: '55 seg',
    whatItDoes: 'Cruza los tres medios electrónicos en pestañas dedicadas, aplica la tasa de comisión Credibanco vigente (2,65 %) y alerta cualquier diferencia antes de marcar el paso como completado.',
    steps: [
      {
        title: 'Pestaña Credibanco (3a)',
        desc: 'Ingresa Mastercard, Visa y Amex (incluyendo comprobantes de madrugada) por vendedor y verifica el cruce contra la planilla.'
      },
      {
        title: 'Pestaña QR Redeban (3b)',
        desc: 'Importa el archivo CSV de Redeban para asignar automáticamente cada transacción al vendedor según su turno.'
      },
      {
        title: 'Pestaña Puntos Colombia (3c)',
        desc: 'Registra el total del día (manual o Excel). Si no hubo redenciones en las planillas, el paso se completa con $0.'
      },
      {
        title: 'Marca el Paso 3 como completado',
        desc: 'Puedes copiar el resumen consolidado con un clic o usar «Restablecer» si necesitas volver a cargar los soportes.'
      }
    ],
    rules: [
      'Requiere tener completado el Paso 2 para traer los totales declarados por cada vendedor.',
      'La tasa de comisión de Credibanco se parametriza por fecha de vigencia en Configuración › Parámetros.',
      'Restablecer limpia las tres pestañas (Credibanco, QR y Puntos) en una sola acción confirmada.'
    ],
    screens: [
      {
        src: 'assets/screens/paso3-electronicos.png',
        label: 'Paso 3 · Medios electrónicos',
        caption: 'Conciliación por pestañas (Credibanco, QR, Puntos Colombia) con semáforo de estado por medio.'
      }
    ],
    storyboard: [
      'Mostrar las 3 pestañas (Credibanco, QR y Puntos Colombia) y sus indicadores de estado.',
      'Explicar el cruce entre los comprobantes del datáfono y lo declarado por el vendedor en Paso 2.',
      'Mostrar la comisión calculada automáticamente y el botón «Copiar resumen».',
      'Completar el Paso 3 para habilitar el cuadre de caja en el Paso 4.'
    ]
  },

  'paso-4': {
    id: 'paso-4',
    type: 'module',
    category: 'Jornada Diaria · Paso 4 de 6',
    reelFilter: 'jornada',
    shortTitle: 'Paso 4 · Caja y Dominus',
    icon: 'step',
    stepNum: '4',
    route: '/jornada/caja',
    title: 'Paso 4 · Consolidado, saldo en caja y fondo de ahorro',
    lead: 'Cuadra el saldo acumulado de efectivo en planilla contra Dominus, monitorea el fondo de ahorro para arriendo, revisa gastos del día y genera el PDF final anexado.',
    duration: '60 seg',
    whatItDoes: 'Calcula el saldo de efectivo acumulado de la estación (movimientos de caja + efectivo diario del Paso 2), lo contrasta contra el saldo digitado de Dominus y permite anexar la tabla de saldo al PDF del consolidado.',
    steps: [
      {
        title: 'Digita el «Saldo acumulado de Dominus» y guarda',
        desc: 'El sistema calcula automáticamente la diferencia (Dominus − Planilla) indicando si Cuadra, Planilla mayor o menor.'
      },
      {
        title: 'Revisa Fondo de ahorro y Gastos del día',
        desc: 'Consulta el saldo acumulado de arriendo (puedes registrar pagos desde el fondo) y los gastos administrativos de la fecha.'
      },
      {
        title: 'Opcional: adjunta el PDF de Dominus',
        desc: 'Arrastra el PDF del consolidado para descargar un único PDF final con la página de saldo en caja integrada.'
      },
      {
        title: 'Pulsa «Completar paso 4»',
        desc: 'Una diferencia distinta de cero no bloquea el cierre: lo importante es que quede calculada y auditada.'
      }
    ],
    rules: [
      'Requiere Pasos 2 y 3 completados para poder cerrarse definitivamente.',
      'El botón «Restablecer» borra únicamente el saldo Dominus del día y devuelve el Paso 4 a Pendiente sin tocar caja ni gastos.',
      'El aporte diario automático al fondo de ahorro ($250.000) se suma al cerrar la jornada en el Paso 6.'
    ],
    screens: [
      {
        src: 'assets/screens/paso4-caja.png',
        label: 'Paso 4 · Consolidado y caja',
        caption: 'Cuadre contra Dominus, desglose de saldo en caja, fondo de ahorro para arriendo y generador de PDF final.'
      }
    ],
    storyboard: [
      'Mostrar la tarjeta superior «Cuadre contra Dominus» y escribir el saldo acumulado.',
      'Explicar el resultado visual de diferencia y la tabla de composición de caja.',
      'Mostrar los paneles laterales de Fondo de ahorro para arriendo y Gastos del día.',
      'Enseñar cómo arrastrar el PDF de Dominus o completar el Paso 4 directamente.'
    ]
  },

  'paso-5': {
    id: 'paso-5',
    type: 'module',
    category: 'Jornada Diaria · Paso 5 de 6',
    reelFilter: 'jornada',
    shortTitle: 'Paso 5 · Inventario',
    icon: 'step',
    stepNum: '5',
    route: '/jornada/inventario',
    title: 'Paso 5 · Medición de tanques e inventario físico',
    lead: 'Convierte las alturas medidas con vara en pista (cm) a galones reales usando las tablas de aforo, evalúa variación contra tolerancia, autonomía y stock de lubricantes.',
    duration: '60 seg',
    whatItDoes: 'Interpola cada lectura de tanque restando el volumen muerto (20 gal), contrasta el inventario medido contra el teórico (inicial + recepciones − ventas del Paso 2) y calcula días de autonomía por combustible.',
    steps: [
      {
        title: 'Digita o pega las alturas de los 6 tanques en centímetros',
        desc: 'Al guardar, el servidor calcula los galones exactos según la tabla de aforo asignada a cada tanque.'
      },
      {
        title: 'Revisa Variación de combustibles y Autonomía',
        desc: 'Verifica si cada combustible está dentro de tolerancia y cuántos días de venta cubre el inventario actual.'
      },
      {
        title: 'Pestaña Lubricantes y Aditivos',
        desc: 'Sincroniza las ventas del Paso 2, registra traslados oficina ↔ mostrador y controla qué productos reponer.'
      },
      {
        title: 'Pulsa «Marcar paso 5 completado»',
        desc: 'Se habilita cuando el Paso 2 está listo y los tanques tienen su medición guardada.'
      }
    ],
    rules: [
      'La autonomía usa el promedio de galones vendidos en el mismo día de la semana (no un promedio plano).',
      'Si la autonomía cae por debajo de los umbrales de advertencia o críticos, se abre automáticamente una alerta en la campana.',
      'Restablecer limpia las mediciones y movimientos sincronizados de la fecha abierta sin perder existencias iniciales.'
    ],
    screens: [
      {
        src: 'assets/screens/paso5-inventario.png',
        label: 'Paso 5 · Tanques e inventario',
        caption: 'Lectura de vara por tanque, cálculo de variación en galones y días de autonomía por combustible.'
      }
    ],
    storyboard: [
      'Explicar el flujo real: medir en pista con vara y digitar centímetros en la tablet.',
      'Guardar las lecturas y mostrar el cálculo automático de galones por tabla de aforo.',
      'Señalar la tabla de Variación (teórico vs medido) y los días de autonomía.',
      'Cambiar brevemente a la pestaña de Lubricantes y pulsar «Marcar paso 5 completado».'
    ]
  },

  'paso-6': {
    id: 'paso-6',
    type: 'module',
    category: 'Jornada Diaria · Paso 6 de 6',
    reelFilter: 'jornada',
    shortTitle: 'Paso 6 · Cierre y Excel',
    icon: 'step',
    stepNum: '6',
    route: '/jornada/cierre',
    title: 'Paso 6 · Cierre definitivo, solo lectura y descargas',
    lead: 'Consolida el estado de los 5 pasos, registra observaciones operativas, cierra la jornada en modo inmutable y dispara automáticamente 5 actualizaciones internas más las descargas Excel.',
    duration: '60 seg',
    whatItDoes: 'Es el punto de control final del día. Al confirmar el cierre, la jornada queda bloqueada en solo lectura y emite el evento de dominio JournalClosedEvent hacia los módulos de ahorro, horas, aditivos, alertas y estadísticas.',
    steps: [
      {
        title: 'Revisa los indicadores y el Resumen del día',
        desc: 'Verifica pasos completos (5 de 5), vendedores con descuadre, variación de combustibles y alertas nuevas.'
      },
      {
        title: 'Agrega observaciones operativas si es necesario',
        desc: 'El panel inferior de observaciones guarda notas por paso o generales que viajan incluidas al Excel consolidado.'
      },
      {
        title: 'Pulsa «Cerrar jornada» y confirma en el diálogo',
        desc: 'La jornada pasa a estado Cerrada (solo lectura) y se actualizan solos estadísticas, objetivos, incentivos, horas extra y alertas.'
      },
      {
        title: 'Descarga los archivos del día o abre la Pantalla de cierre',
        desc: 'Genera en un clic PLANILLA VENTAS, LUBRICANTES Y VARIOS, VARIACIÓN, COMPLEMENTO DOMINUS y el libro completo de la jornada (.xlsx).'
      }
    ],
    rules: [
      'Una jornada cerrada nunca se puede reabrir ni modificar (bloqueo garantizado tanto en frontend como en backend con 409 Conflict).',
      'Al cerrar se actualizan automáticamente 5 subsistemas sin intervención manual del administrador.',
      'Toda jornada cerrada permanece consultable para siempre desde «Historial de jornadas».'
    ],
    screens: [
      {
        src: 'assets/screens/paso6-cierre.png',
        label: 'Paso 6 · Cierre y descargas',
        caption: 'Resumen consolidado de los 5 pasos, tarjeta de descargas Excel (.xlsx) y variación de combustibles.'
      }
    ],
    storyboard: [
      'Mostrar los 3 indicadores superiores (Pasos completos, Descuadres y Alertas nuevas).',
      'Escribir una observación operativa y hacer clic en «Cerrar jornada».',
      'Confirmar el cierre y mostrar el banner de Solo lectura + la pantalla de jornada cerrada.',
      'Descargar uno de los archivos Excel (.xlsx) para demostrar el formato listo para auditoría.'
    ]
  },

  'personal-turnos': {
    id: 'personal-turnos',
    type: 'module',
    category: 'Capacitación · Personal',
    reelFilter: 'gestion',
    shortTitle: 'Turnos y Horas Extra',
    icon: 'calendar',
    route: '/personal/turnos',
    title: 'Vendedores, Malla de Turnos y Horas Extra',
    lead: 'Administra el equipo de isleros, programa la malla mensual con rotación automática 2×2 y liquida las horas efectivas y recargos de cada quincena sin cálculos manuales.',
    duration: '55 seg',
    whatItDoes: 'Separa el catálogo de trabajadores (activos/inactivos con historial intacto), la programación mensual con semáforo de cobertura día/noche/apoyo y la planilla de horas extra calculada a partir de las jornadas cerradas.',
    steps: [
      {
        title: 'Gestiona vendedores en Personal › Vendedores',
        desc: 'Crea o edita vendedores con rol Titular o Apoyo; nunca se eliminan, solo se desactivan conservando su historial.'
      },
      {
        title: 'Programa la malla mensual en Personal › Malla de turnos',
        desc: 'Asigna turnos puntuales, rangos de fechas o genera la rotación automática 2×2 con vista previa antes de confirmar.'
      },
      {
        title: 'Consulta horas trabajadas y recargos en Personal › Horas extra',
        desc: 'Cada jornada cerrada registra las horas reales trabajadas (incluyendo reemplazos y festivos de Colombia) para liquidación.'
      }
    ],
    rules: [
      'El calendario de festivos colombianos se calcula automáticamente en el backend para recargos dominicales y festivos.',
      'Los parámetros de jornada máxima y recargos se configuran por vigencia en Configuración › Parámetros › Horas extra.'
    ],
    screens: [
      {
        src: 'assets/screens/turnos-malla.png',
        label: 'Malla de turnos',
        caption: 'Grilla mensual por vendedor con códigos de turno, rotación automática 2×2 y cobertura diaria.'
      }
    ],
    storyboard: [
      'Abrir la Malla de turnos y mostrar los códigos con colores por familia de turno.',
      'Enseñar cómo asignar un turno o abrir el asistente de rotación automática 2×2.',
      'Pasar brevemente a Horas extra para mostrar el consolidado generado tras cerrar jornadas.'
    ]
  },

  'resultados-incentivos': {
    id: 'resultados-incentivos',
    type: 'module',
    category: 'Capacitación · Resultados',
    reelFilter: 'gestion',
    shortTitle: 'Resultados e Incentivos',
    icon: 'chart',
    route: '/resultados/incentivos',
    title: 'Resultados, Metas, Rendimiento e Incentivos',
    lead: 'Analiza el desempeño real de la estación y de cada vendedor con comparativas justas por turno, cumplimiento de metas anuales e incentivos automáticos por aditivos.',
    duration: '60 seg',
    whatItDoes: 'Reúne el bloque analítico completo: metas y cumplimiento, ganancia por combustible, variación mensual, estadísticas de ventas, rendimiento frente a la estación e incentivos por aditivos vendidos.',
    steps: [
      {
        title: 'Configura incentivos por unidad en Resultados › Incentivos › Aditivos',
        desc: 'Consulta cuánto paga hoy cada aditivo, despliega su historial de vigencias o programa una «Nueva regla» a futuro.'
      },
      {
        title: 'Revisa el pago del mes en Cálculo del mes',
        desc: 'Elige cualquier mes desde noviembre 2025 para ver cuánto ganó cada vendedor según las jornadas cerradas.'
      },
      {
        title: 'Analiza Rendimiento, Metas y Estadísticas',
        desc: 'Compara vendedores frente al promedio de la estación en el mismo tipo de turno y descarga reportes de días específicos.'
      }
    ],
    rules: [
      'Las reglas de incentivos solo aplican a fechas posteriores a la última jornada cerrada para proteger cierres históricos.',
      'El rendimiento compara únicamente turnos equivalentes (mismo día de semana, período y rol) sin mezclar duraciones.'
    ],
    screens: [
      {
        src: 'assets/screens/incentivos.png',
        label: 'Incentivos · Aditivos',
        caption: 'Gestión de reglas de incentivo por unidad vendida, historial de vigencias y programación futura.'
      },
      {
        src: 'assets/screens/rendimiento.png',
        label: 'Rendimiento',
        caption: 'Índice de cada vendedor frente al promedio de la estación y ajuste normalizado por turno.'
      },
      {
        src: 'assets/screens/metas-cumplimiento.png',
        label: 'Metas y cumplimiento',
        caption: 'Seguimiento semanal y mensual de metas de combustible y canasta con avance real.'
      },
      {
        src: 'assets/screens/estadisticas.png',
        label: 'Estadísticas',
        caption: 'Gráficas de distribución de ventas por combustible y evolución diaria.'
      }
    ],
    storyboard: [
      'Entrar a Incentivos › Aditivos, desplegar un historial y mostrar el panel «Nueva regla».',
      'Cambiar a la pestaña «Cálculo del mes» y seleccionar agosto 2026.',
      'Mostrar un vistazo rápido a Rendimiento y Metas de cumplimiento con sus gráficas.'
    ]
  },

  'configuracion-respaldos': {
    id: 'configuracion-respaldos',
    type: 'module',
    category: 'Capacitación · Administración',
    reelFilter: 'gestion',
    shortTitle: 'Configuración y Respaldos',
    icon: 'settings',
    route: '/configuracion/parametros/colores',
    title: 'Configuración, Colores Personalizados y Respaldos',
    lead: 'Personaliza los colores de combustibles, turnos y vendedores, gestiona las alertas de autonomía y protege la base de datos con copias de seguridad y restauración auditada.',
    duration: '50 seg',
    whatItDoes: 'Centraliza toda la parametrización del negocio: tablas de aforo, tanques, umbrales de autonomía, precios de combustible, catálogo de productos, paleta visual editable y respaldos PostgreSQL.',
    steps: [
      {
        title: 'Personaliza colores en Configuración › Parámetros › Colores',
        desc: 'Elige tonos de la paleta curada o un código hexadecimal (#RRGGBB) con validación automática de contraste seguro.'
      },
      {
        title: 'Atiende alertas en Alertas de inventario',
        desc: 'Marca alertas críticas o de advertencia como leídas o atendidas con nota de seguimiento (ej. pedido de cisterna).'
      },
      {
        title: 'Protege los datos en Configuración › Respaldos',
        desc: 'Genera copias de seguridad descargables (.dump) y consulta la auditoría de respaldos o restauraciones.'
      }
    ],
    rules: [
      'Los cambios de color se guardan en PostgreSQL (V48) y se propagan al instante en gráficas, chips de turno y vistas.',
      'La restauración de un respaldo exige frase de confirmación explícita («RESTAURAR») y registra auditoría completa.'
    ],
    screens: [
      {
        src: 'assets/screens/config-colores.png',
        label: 'Colores del sistema',
        caption: 'Personalización editable de colores para combustibles, familias de turno y vendedores.'
      },
      {
        src: 'assets/screens/config-respaldos.png',
        label: 'Respaldos BD',
        caption: 'Generación, descarga, restauración controlada e historial de auditoría de respaldos.'
      },
      {
        src: 'assets/screens/alertas-inventario.png',
        label: 'Alertas de inventario',
        caption: 'Bandeja de alertas de autonomía por combustible con estados Activa, Leída y Atendida.'
      }
    ],
    storyboard: [
      'Entrar a Configuración › Parámetros › Colores y cambiar el color de un combustible en vivo.',
      'Abrir Alertas de inventario y mostrar cómo se atiende una alerta con nota.',
      'Ir a Configuración › Respaldos y enseñar el botón de generar y descargar respaldo.'
    ]
  },

  'galeria-reels': {
    id: 'galeria-reels',
    type: 'reels-gallery',
    category: 'Videoteca de Capacitación',
    shortTitle: 'Galería de Reels (9:16)',
    icon: 'play',
    title: 'Videoteca de Capacitación — Cápsulas tipo Reels',
    lead: 'Recorre toda la lógica de EDS Bellavista en micro-videos verticales de menos de 1 minuto. Haz clic en cualquier cápsula para abrir su módulo con guía paso a paso y reproductor.'
  },

  soporte: {
    id: 'soporte',
    type: 'support',
    category: 'Validación & Acompañamiento',
    shortTitle: 'Checklist & Soporte',
    icon: 'check',
    title: 'Checklist de Capacitación con el Cliente y Soporte',
    lead: 'Usa esta lista interactiva durante la capacitación o entrega final en EDS Bellavista para validar cada flujo operativo. Tu avance queda guardado en este navegador.'
  }
};
