# Aula Virtual SINAPSIS

Sistema de Gestión de Cursos para CEPREUNA - Centro Preuniversitario UNA Puno

## Requisitos

- Node.js 18+
- npm 9+
- Una cuenta de Google con acceso al Google Spreadsheet de datos
- Una cuenta de GitHub para el despliegue

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/tu-usuario/aula-sinapsis.git
cd aula-sinapsis
```

2. Instalar dependencias:
```bash
npm install
```

3. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

## Configuración del Backend (Google Apps Script)

### Paso 1: Crear el Web App

1. Ir a [Google Apps Script](https://script.google.com)
2. Crear un nuevo proyecto
3. Copiar el contenido de `api.gs` en el editor
4. Guardar el proyecto

### Paso 2: Desplegar como Web App

1. Click en **Implementar** → **Nueva implementación**
2. Seleccionar tipo: **App web**
3. Configurar:
   - Descripción: "API Aula Virtual SINAPSIS"
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
4. Click en **Implementar**
5. Copiar la URL del Web App

### Paso 3: Configurar la URL en el Frontend

1. Abrir `src/utils/constants.ts`
2. Reemplazar `TU_SCRIPT_ID_AQUI` con tu URL:
```typescript
export const API_BASE_URL = 'https://script.google.com/macros/s/TU_SCRIPT_ID_REAL/exec';
```

## Estructura del Google Spreadsheet

El Spreadsheet debe tener:

### Hojas de Semanas (SEMANA 1, SEMANA 2, etc.)
Columnas requeridas:
- CICLO (URL de imagen)
- Curso
- Tema
- Subtema
- Area (Ingenerias/Biomedicas/Sociales)
- PDF CEPRE (URL de Google Drive)
- Solucionario (URL de Google Drive)
- Quizizz (URL de Quizizz)

### Hoja USUARIOS
Columnas requeridas:
- CORREO
- USUARIO
- AREA (Ingenerias/Biomedicas/Sociales)
- CICLO

## Despliegue en GitHub Pages

### Opción 1: Automático con GitHub Actions

1. Subir el código a GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/tu-usuario/aula-sinapsis.git
git push -u origin main
```

2. En GitHub, ir a **Settings** → **Pages**
3. En "Build and deployment":
   - Source: **GitHub Actions**
4. El deploy se ejecutará automáticamente

### Opción 2: Manual

1. Compilar el proyecto:
```bash
npm run build
```

2. El contenido de `dist/` puede desplegarse en cualquier hosting estático

## URLs de Acceso

Después del despliegue, las URLs serán:

- **Ingenierías**: `https://tu-usuario.github.io/aula-sinapsis/#/ingenerias`
- **Biomédicas**: `https://tu-usuario.github.io/aula-sinapsis/#/biomedicas`
- **Sociales**: `https://tu-usuario.github.io/aula-sinapsis/#/sociales`

## Sistema de Autenticación

- Los usuarios se autentican con su correo electrónico
- El correo debe estar registrado en la hoja USUARIOS del Spreadsheet
- Cada usuario solo puede acceder al área asignada en su registro
- La sesión se mantiene en localStorage

## Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Compila para producción
- `npm run preview` - Preview de la compilación

## Tecnologías

- React 18
- TypeScript
- Vite
- React Router v6
- Tailwind CSS
- Google Apps Script (Backend)

## Soporte

Para soporte técnico: https://wa.link/l9jimm
