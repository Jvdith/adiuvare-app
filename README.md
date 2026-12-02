# Adiuvare — Frontend

![Preview de Adiuvare](public/previewreadme.png)

**Adiuvare** es una aplicación web de gestión de eventos solidarios que conecta **asociaciones** con **voluntarios**. Desarrollada como proyecto académico para la asignatura de **Desarrollo de Interfaces (DAD)**.

La idea de esta app es que permita a las asociaciones publicar eventos (recogidas de alimentos, paseos de perros, charlas de salud mental, etc.) y a los voluntarios inscribirse en ellos. La interfaz está diseñada **mobile-first**, simulando una pantalla de iPhone 17 en el navegador de escritorio.

## Tecnologías utilizadas

*   **React 18** (con Vite como empaquetador).
*   **React Router v6** (para la navegación y rutas protegidas).
*   **Context API** (para el modo oscuro y estado global).
*   **CSS puro** (variables CSS para los temas, sin frameworks externos).
*   **Fetch API** (conexión con el backend Spring Boot).
*   **Vite PWA** (Service Worker y manifest para funcionamiento offline e instalación).

---

## Ver backend y Documentación del backend

[Backend y Manuales de Instalación/Usuario](https://github.com/Jvdith/adiuvare-backend)

---

## Funcionalidades destacadas

### Lo básico
- **Modo claro/oscuro** persistente (guardado en `localStorage`).
- **Login y Registro** con validación y feedback al usuario (mensajes de error/éxito, y control de correos duplicados).
- **Home** con buscador, categorías y tarjetas de eventos.
- **Página 404** personalizada para rutas inexistentes.
- **Diseño responsive** adaptado a móvil y escritorio.

### Trabajo extra e innovación (no exigido, pero implementado)
- **Sistema de Roles (Voluntario vs Asociación)**: La app cambia dinámicamente según el rol. Las asociaciones ven un botón para **crear eventos** y solo gestionan sus propios eventos. Los voluntarios pueden buscar eventos, inscribirse y guardarlos en favoritos. La navegación inferior también se adapta (oculta favoritos a las asociaciones).
- **Creación dinámica de categorías**: Al crear un evento, la asociación puede **crear una nueva categoría** sobre la marcha, que se guarda en la base de datos.
- **Configuración del perfil**: El usuario puede cambiar su nombre, correo y **subir una foto de perfil** (convertida a Base64 y guardada en la base de datos a través del backend).
- **Centro de Ayuda completo**: No es un simple acordeón. Incluye un **buscador en tiempo real**, un índice lateral por categorías y artículos de ayuda estructurados.
- **Búsqueda y filtrado avanzado**: Buscador por texto con validaciones (mínimo 2 caracteres) y filtros por categoría con "chips" que se pueden quitar individualmente.
- **Gestión completa de Eventos**: Formulario de inscripción, cancelación con modal de confirmación, y panel de "Mis Inscripciones".
- **PWA (Progressive Web App)**: La aplicación es instalable, cuenta con un Service Worker para el modo offline y ha sido validada con Lighthouse.

---

## Instalación y uso

### Requisitos previos
- Tener **Node.js 18+** y **npm** instalados.
- Tener el **backend** de Adiuvare arrancado en el puerto `8080` (puedes encontrarlo en el repo [adiuvare-backend](https://github.com/Jvdith/adiuvare-backend)).

### Pasos para desarrollo

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/Jvdith/adiuvare-frontend.git

2. **Entrar a la carpeta**
   ```bash
   cd prototipo-app-react

3. **Instalar las dependencias**
   ```bash
   npm install

4. **Arrancar el servidor de desarrollo**
   ```bash
   npm run dev

La aplicación se abrirá en http://localhost:5173.

### Pasos para probar la PWA

  **Para probar el Service Worker y el modo offline, debes compilar la app**:

    npm run build
    
    npm run preview

Se abrirá en http://localhost:4173.