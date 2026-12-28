import type { ProjectTexts } from "../types";

export const projects: ProjectTexts = {
  "sd-chat": {
    description: "Una app de mensajería móvil segura: mensajes y archivos con cifrado de extremo a extremo, vinculación de dispositivos y una copia de seguridad de la clave que solo puede abrir el usuario.",
    details: "SD Chat es una app de React Native hecha con Expo que da prioridad a la privacidad y la seguridad. Es solo para uso interno, con unos 15 usuarios. Todos los mensajes tienen cifrado de extremo a extremo: solo pueden leerlos quien los envía y quien los recibe. La app usa Supabase para sincronizar los datos en tiempo real, así que los mensajes llegan al momento a todos los dispositivos. Expo Push Notifications avisa de los mensajes nuevos aunque la app esté en segundo plano.",
    story: "Todo empezó cuando mi padre quiso enviarme una foto de su pasaporte por Messenger. Por error la publicó en Facebook y todo el mundo podía verla. Me asusté mucho y tardé casi una hora en explicarle cómo borrarla. Además, en Vietnam todavía se sabe poco sobre privacidad y seguridad, sobre todo entre las personas mayores. Quiero crear una app que mi familia y mis amigos puedan usar sin preocuparse por su privacidad.",
    journey: [
      { title: "Protocolos criptográficos", description: "Tenía conocimientos básicos de protocolos criptográficos por un curso de seguridad en Haaga-Helia, impartido por Tero Karvinen. Su sitio web: https://terokarvinen.com/. Allí aprendí cifrado simétrico y asimétrico, intercambio de claves, hash, cifrado y descifrado." },
      { title: "Elección de tecnologías", description: "Para la app elegí Expo y React Native, que sirven para Android y iOS. Por ahora solo está disponible la versión de Android. El backend es Supabase: base de datos, almacenamiento de imágenes y documentos, tiempo real para los mensajes y Edge Functions para las notificaciones push. Los mensajes usan cifrado simétrico. Hago el cifrado con bibliotecas de JavaScript: ChaCha20-Poly1305 para cifrar, X25519 para los pares de claves, ECDH para el intercambio de claves y expo-secure-store para guardar datos de forma segura en el teléfono." },
      { title: "De un dispositivo a varios: vinculación", description: "Al principio la app era para un solo dispositivo. Para usar varios tuve que rediseñar la gestión de claves, porque la clave privada tiene que llegar al teléfono nuevo de forma segura. La primera solución fue vincular dispositivos. En las primeras versiones la clave privada iba directamente en un código QR, y eso lo quité. Ahora los dos teléfonos confirman un código de 4 cifras en la misma habitación. El servidor comprueba el código y bloquea tras varios intentos fallidos, y la clave se entrega cifrada solo para esa sesión." },
      { title: "La copia de seguridad de la clave", description: "La vinculación no sirve si se pierden todos los dispositivos, así que creé una segunda forma de recuperación. La clave se bloquea en el teléfono con una frase de recuperación distinta de la contraseña. Solo la versión cifrada se sube a un almacén que funciona en Docker en una Raspberry Pi en mi casa. Solo se llega a ella por un Cloudflare Tunnel limitado a /backup/*, así que no hay puertos abiertos en mi red. El almacén comprueba por sí mismo el token de Supabase, por lo que funciona aunque Supabase esté caído. Nunca ve la frase ni la clave. Si se olvida la frase, nadie puede abrir la copia. Está hecho así a propósito." },
      { title: "Refuerzo de la seguridad", description: "Después busqué puntos débiles en la app y los corregí uno por uno. La clave de administrador estaba incluida en versiones anteriores, donde cualquiera podía sacarla del APK, así que la eliminé. Las imágenes y los archivos ahora se cifran antes de subirlos y se guardan con nombres aleatorios. Las claves públicas de los contactos se guardan en el primer uso, y la app avisa antes de confiar en una que ha cambiado. Las claves de un código QR o de una copia se comparan con la clave pública de la cuenta antes de guardarlas. Cambié una derivación de claves escrita a mano por el estándar HKDF, y las claves bloqueadas con el método antiguo se siguen abriendo." },
      { title: "Probar como un usuario real", description: "Cada función tiene una prueba de Maestro: registro y confirmación del correo, envío de mensajes, imágenes y archivos, reenvío, edición, bloqueo del código de vinculación, y copia y recuperación de una clave. Las pruebas se ejecutan en GitHub Actions. Primero van las pruebas unitarias de Jest del cifrado y la vinculación: si una falla, el proceso se detiene antes de los 45 minutos de pruebas de extremo a extremo." },
    ],
    architecture: {
      title: "Dónde están los datos",
      caption: "La app cifra los textos y los archivos antes de subirlos. Supabase hace funcionar el chat. La Raspberry Pi solo guarda la copia de la clave. Los nombres de los espacios de almacenamiento y de las funciones son inventados.",
      alt: "Diagrama de arquitectura en inglés: la app del teléfono intercambia archivos y mensajes cifrados con Supabase y guarda una copia de la clave de identidad bloqueada en una Raspberry Pi. Versión completa en texto más abajo.",
      text: [
        { heading: "App (React Native + Expo, en el teléfono)", items: [
          "Esencial: la clave privada de identidad, en el almacenamiento seguro del teléfono. Abre todo lo demás.",
          "No esencial: las claves de conversación (se vuelven a desbloquear desde las copias de la base de datos), la sesión (guardada cifrada; si se pierde, basta con volver a iniciar sesión), la caché de la lista de chats (se rehace al cargar la app) y los ajustes de tema, PIN y huella (se configuran de nuevo en otro teléfono).",
        ] },
        { heading: "Supabase (nube)", items: [
          "Almacenamiento, esencial: imágenes y archivos del chat, todos cifrados. No esencial: fotos de perfil.",
          "Base de datos, esencial: mensajes (texto cifrado), claves de conversación bloqueadas (solo los miembros pueden abrirlas), cuentas y perfiles, conversaciones y miembros, datos de los archivos y ajustes de la copia de la clave (necesarios para abrir la copia de la Pi).",
          "Base de datos, no esencial: reacciones, lista de notificaciones y dispositivos, y solicitudes de vinculación temporales.",
          "Cada usuario solo accede a sus propios chats. El servidor nunca tiene una clave de conversación o de identidad desbloqueada.",
          "Edge Functions, que no guardan nada: ring-bell avisa al destinatario, hand-over pasa una clave bloqueada a un dispositivo nuevo y say-goodbye elimina la cuenta.",
        ] },
        { heading: "Raspberry Pi (almacén de claves local, opcional para cada usuario)", items: [
          "Las solicitudes pasan por un túnel seguro (la única entrada), una puerta de enlace que filtra el tráfico y un servicio que comprueba quién las hace. Después llegan al disco local.",
          "Esencial: la clave de identidad bloqueada, que la Pi no puede abrir. No esencial: la caché de comprobación de sesión, que se actualiza sola.",
          "Se puede hacer una copia nueva desde cualquier teléfono que todavía tenga la clave.",
        ] },
        { heading: "Cómo se conectan", items: [
          "App y almacenamiento: subida y descarga de archivos cifrados.",
          "App y base de datos: lectura y escritura de mensajes cifrados, con actualizaciones en tiempo real.",
          "De la app a Edge Functions: llamada a una función para vincular o eliminar la cuenta.",
          "De la base de datos a Edge Functions y a la app: un mensaje nuevo envía una notificación push al teléfono.",
          "App y Raspberry Pi: copia o recuperación de la clave de identidad bloqueada.",
        ] },
        { heading: "Si se pierde el teléfono", items: [
          "Primero, iniciar sesión en un teléfono nuevo.",
          "Después, recuperar la clave de identidad: vincular otro dispositivo, o descargar la copia de la Pi y escribir la frase de recuperación.",
          "La clave de identidad desbloquea las claves de conversación, que abren los mensajes y los archivos.",
        ] },
      ],
    },
  },
  "accessibility-scan": {
    description: "Analiza un sitio web completo, página por página: accesibilidad, SEO, rendimiento y buenas prácticas.",
    details: "A11y Site Scanner analiza un sitio web completo a partir de una sola dirección. Recorre el sitio por sus enlaces y su mapa del sitio, respeta robots.txt, trata la dirección con www y sin www como un mismo sitio y revisa hasta 800 páginas. Tú eliges qué revisar: accesibilidad según WCAG 2.0, 2.1 y 2.2 (niveles A y AA), con la gravedad y ayuda para corregir; nueve controles de SEO por página (estado, longitud del título y de la metadescripción, H1, canonical, lang, viewport, texto alternativo); métricas de rendimiento con auditorías de Lighthouse en una muestra de páginas para Core Web Vitals; y buenas prácticas de Lighthouse. El progreso se ve en directo y el análisis se puede pausar y reanudar. Los resultados muestran la puntuación media por categoría, los problemas más comunes según su impacto y las páginas que hay que corregir, con búsqueda, filtros y orden en ordenador y móvil. Solo el titular de la cuenta ve los resultados. Los invitados pueden hacer un análisis más pequeño por hora.",
    architecture: {
      title: "Dónde están los datos",
      caption: "El usuario inicia un análisis en el navegador, una Raspberry Pi hace el trabajo y casi todo lo que vale la pena guardar está en una base de datos en la nube. Las flechas continuas llevan datos y las discontinuas son notificaciones. Los nombres de funciones, servicios, archivos y grupos de datos son inventados.",
      alt: "Diagrama de arquitectura en inglés: la app web del navegador se comunica con Netlify y Supabase, y una Raspberry Pi hace el análisis. Casi todos los datos esenciales están en la base de datos de Supabase. Versión completa en texto más abajo.",
      text: [
        { heading: "Navegador del usuario (app web)", items: [
          "El usuario escribe la dirección de un sitio para iniciar un análisis. Los resultados se cargan al verlos y no se guardan aquí. El trabajo sigue en segundo plano.",
          "Esencial: el acceso de invitado. Los resultados de un invitado solo se pueden volver a abrir en este navegador.",
          "No esencial: la sesión del miembro (basta con volver a iniciarla), las preferencias (tema de color y opción de correo) y las copias de informes en la carpeta de descargas (Excel, CSV y Markdown) y en el correo (PDF, Excel y Markdown).",
        ] },
        { heading: "Netlify (aloja la app web, no guarda datos de usuarios)", items: [
          "Funciones: log-in inicia y cierra sesión, start-check pone un análisis en la cola y make-report crea los informes para descargar.",
          "No esencial: los ajustes de la app (límites y conexiones, que se pueden volver a introducir).",
        ] },
        { heading: "Supabase (almacenamiento principal)", items: [
          "Base de datos, esencial: cuentas de miembros, la lista premium (se concede a mano), historial de análisis, resultados detallados (problemas, puntuaciones y auditorías) y marcas personales (falsas alarmas, exclusiones y notas).",
          "Base de datos, no esencial: la cola de trabajos, los totales de puntuación (se pueden recalcular con los resultados) y el límite de invitados, que separa en el tiempo sus análisis.",
          "Servicios: el acceso a resultados muestra a cada uno solo los suyos, las actualizaciones en directo avisan del progreso y el servicio de inicio de sesión comprueba los accesos y envía los correos de la cuenta.",
        ] },
        { heading: "Raspberry Pi (hace el análisis, no guarda nada esencial)", items: [
          "Los revisores de páginas prueban sitios públicos y crean informes. El panel de uso muestra los totales, solo al propietario.",
          "Archivos locales, ninguno esencial: el acceso del propietario (se vuelve a crear con un comando), los ajustes de la Pi (se pueden volver a introducir) y un registro de actividad que borra solo las entradas antiguas.",
        ] },
        { heading: "Navegador del propietario (panel de uso)", items: ["No esencial: la sesión del propietario. Basta con volver a iniciarla."] },
        { heading: "Cómo se conectan", items: [
          "Navegador del usuario y Netlify, en ambos sentidos: páginas vistas, inicios de sesión, análisis nuevos y descargas.",
          "Netlify y Supabase: los inicios de sesión, los análisis nuevos y las marcas van a Supabase; las cuentas y los resultados vuelven.",
          "De Supabase al navegador del usuario: sus propios resultados, avisos de progreso y correos para confirmar la dirección y restablecer la contraseña.",
          "Supabase y Raspberry Pi: los trabajos, las marcas y los totales de uso van a la Pi; los resultados, las puntuaciones y el progreso vuelven.",
          "De la Raspberry Pi al servicio de correo y al usuario: un correo cuando el informe está listo.",
          "Navegador del propietario y Raspberry Pi, en ambos sentidos: sesión del propietario, totales de uso y su descarga.",
        ] },
      ],
    },
  },
  "accessibility-view": {
    description: "Un plugin de Figma que revisa el contraste según WCAG, simula el daltonismo y crea paletas de colores con ayuda de la IA.",
    details: "Accessibility View es un plugin de Figma que ayuda a crear diseños más accesibles. Revisa el contraste de color según las WCAG, simula varios tipos de daltonismo y crea con IA paletas de colores que cumplen las normas de accesibilidad. El plugin analiza los elementos del diseño en tiempo real con la API de Figma y da sugerencias prácticas de mejora. Así, más personas pueden usar el resultado, también las que tienen discapacidad visual.",
    liveLabel: "Obtener el plugin",
    story: "Cuando trabajaba en control de calidad, había una tarea que se solapaba con mis otras responsabilidades. Era muy fácil y se podía resolver antes, en el diseño y no en el desarrollo. Por eso decidí crear una herramienta para ayudar a los diseñadores.",
    journey: [
      { title: "Idea inicial", description: "La idea surgió de la necesidad de simplificar la revisión de accesibilidad en nuestro proceso de diseño." },
      { title: "Desarrollo", description: "Empecé por aprender la API de plugins de Figma y preparar un entorno de desarrollo. Las soluciones no me preocupaban mucho, porque ya hay muchas en internet, sobre todo en Stack Overflow. Añadí las funciones una a una: primero la revisión del contraste, después la simulación del daltonismo y por último las paletas con ayuda de la IA." },
    ],
  },
  "playwright-showcase": {
    description: "Un conjunto pequeño de pruebas E2E para apps web, inicio de sesión con MFA y accesibilidad.",
    details: "Playwright Showcase es una colección de pruebas de extremo a extremo hechas con Playwright que muestra buenas prácticas para probar apps web. Incluye pruebas de recorridos habituales, de autenticación multifactor (MFA) y de accesibilidad con Axe. Las pruebas son cortas pero completas y enseñan a escribir pruebas fiables y fáciles de mantener. El proyecto sirve de referencia a desarrolladores que quieren buenas pruebas en sus apps web.",
  },
  "financial-management": {
    description: "Escáner de recibos y control de gastos con OCR, Firebase y gráficos.",
    details: "Financial Management es una app de React Native que ayuda a controlar los gastos escaneando recibos. Tesseract OCR lee el texto de la foto del recibo, así que no hay que escribir los gastos a mano. Los datos se guardan y sincronizan en tiempo real con Firebase Realtime Database y están disponibles en todos los dispositivos. Los gráficos interactivos de Victory Charts muestran en qué se gasta el dinero. El proyecto combina desarrollo móvil, OCR, base de datos en la nube y visualización de datos.",
  },
  timewasting: {
    description: "Una app de juegos de grupo en el navegador para mis amigos. Se comparte un código de 4 caracteres, cada uno entra desde su teléfono y los puntos se actualizan al momento.",
    details: "Time Wasting («Game Night» en el repositorio) es una app de juegos multijugador pensada para el móvil que mis amigos y yo hicimos para nosotros. Escribes tu nombre, eliges un juego y creas una sala o entras en una con un código de 4 caracteres. Sin cuentas ni instalaciones, solo un enlace en el chat del grupo. Supabase gestiona las salas, los jugadores, las rondas y las respuestas. Realtime envía cada entrada, respuesta y cambio de puntos a todos los teléfonos a la vez. Los puntos se calculan en funciones de Postgres y no en el navegador, así que nadie puede hacer trampas. La función leave_room() elimina las salas en un solo paso, para que no quede una sala vacía si dos personas salen a la vez. La app se publica en GitHub Pages con cada push a main.",
    liveLabel: "Jugar",
    story: "Mis amigos y yo ahora vivimos en sitios distintos, y todas las reuniones acababan igual: todos en la misma habitación, o en la misma llamada, callados y mirando el móvil. En lugar de buscar una app que gustara a todos, empezamos a hacer los juegos que queríamos jugar. Alguien manda un código de 4 caracteres al chat del grupo, todos entran desde su teléfono y ya está. El nombre dice claramente para qué sirve. Cuando un juego nos aburre, añadimos otro.",
    journey: [
      { title: "Entrar tiene que ser muy fácil", description: "La primera regla era que nadie tuviera que registrarse. Si entrar lleva más de diez segundos, la mitad del grupo pierde el interés. Por eso basta con un nombre y un código de 4 caracteres. Los códigos evitan caracteres que se confunden, como 0/O y 1/I, porque es fácil equivocarse al leer un código en voz alta con mala conexión." },
      { title: "Todos sincronizados", description: "Supabase Realtime hace casi todo el trabajo: las salas, los jugadores, las rondas y las respuestas están en Postgres, y cada pantalla sigue su sala. Lo que más tuve que pensar fue la confianza. Los puntos se calculan en una función de Postgres y no en el navegador, y las salas se cierran con la función leave_room(), para que dos personas que salen a la vez no crean las dos que queda alguien." },
      { title: "Dos juegos por ahora", description: "Primero llegó Guess the Word, que muestra las letras poco a poco, y después What Is the Object. Cada juego es una carpeta independiente con su configuración y su lista de palabras. Para añadir otro hay que escribir sobre todo el juego, no cambiar la app." },
      { title: "Publicación", description: "La app se publica en GitHub Pages con GitHub Actions en cada push a main. Dos cosas necesitaron cuidado. La compilación debe tener la ruta base correcta, porque el sitio de un proyecto está en /repo-name/ y no en la raíz. Además, index.html se copia a 404.html, para que al recargar una sala se abra la app y no la página 404 de GitHub." },
    ],
  },
  "power-of-branding-event-technical-crew": {
    title: "Power Of Branding (2024) - Equipo técnico / soporte audiovisual",
    description: "Soporte técnico y audiovisual en eventos en directo: montaje de sonido, proyectores y control de audio.",
    details: "En 2024 trabajé en el equipo técnico y audiovisual de Power Of Branding. Ayudé a montar el equipo de música y de eventos: portátiles, proyectores, micrófonos y sistemas de sonido. Durante los eventos equilibré el audio y usé EQ Three y EQ Eight para mejorarlo. También ayudé a desmontar el equipo y a que la parte técnica funcionara bien de principio a fin.",
    tags: ["Soporte audiovisual", "Equipo técnico", "Eventos en directo", "Ingeniería de sonido", "Equilibrio de audio", "Proyectores", "Micrófonos", "Montaje de escenario", "Gestión de equipos", "Soporte técnico"],
    techStack: ["EQ Three", "EQ Eight", "Mezcladores de audio", "Proyectores", "Micrófonos", "Sistemas de sonido", "Escenario y cables"],
  },
  "community-club-room-booking-management": {
    title: "Sala comunitaria (dic. 2023 - actualidad) - Reservas y material",
    description: "Gestión de reservas de la sala, montaje de equipos y mantenimiento del material, y apoyo en eventos y actividades de la comunidad.",
    details: "Desde diciembre de 2023 me encargo de las reservas y del material de la sala comunitaria. Ayudo a montar y usar el equipo: micrófonos, proyectores, sistemas de sonido, mesas de billar, mesas de ping-pong y juegos de mesa. Hago el mantenimiento y me aseguro de que la sala esté ordenada y lista para los eventos. También soy voluntario en los eventos y ayudo con la organización y las actividades de la comunidad.",
    tags: ["Gestión de reservas", "Gestión de material", "Eventos comunitarios", "Apoyo en eventos", "Montaje de sonido", "Montaje de proyectores", "Gestión de la sala", "Voluntariado", "Mantenimiento de equipos", "Coordinación de equipo"],
    techStack: ["Sistemas de sonido", "Micrófonos", "Proyectores", "Gestión de instalaciones", "Control de material", "Organización de eventos"],
  },
};
