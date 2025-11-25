# Aula Virtual SINAPSIS

Sistema de Gestión de Cursos para CEPREUNA - Centro Preuniversitario UNA Puno

## URL de Producción

**https://canazachyub.github.io/aula-sinapsis/**

## Descripción

Aplicación web responsiva que permite a estudiantes de CEPREUNA acceder a material de estudio organizado por semanas y áreas académicas (Ingenierías, Biomédicas, Sociales). Incluye acceso a PDFs, solucionarios y quizzes de Quizizz.

## Características Principales

- **Autenticación por correo** - Los usuarios acceden con el correo registrado
- **Sistema multi-área** - Un usuario puede tener acceso a 1, 2 o 3 áreas
- **Vista responsiva** - Diseño adaptado para móvil (cards) y desktop (tabla)
- **Filtros dinámicos** - Por semana y por área
- **Caché de datos** - 5 minutos para reducir llamadas a la API
- **Deploy automático** - GitHub Actions despliega en cada push a main

## Tecnologías

| Frontend | Backend | Deploy |
|----------|---------|--------|
| React 18 | Google Apps Script | GitHub Pages |
| TypeScript | Google Sheets (BD) | GitHub Actions |
| Vite 5 | - | - |
| React Router v6 | - | - |
| CSS puro (sin Tailwind) | - | - |
| Bootstrap Icons | - | - |

## Estructura del Proyecto

```
aula-sinapsis/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions para deploy automático
├── src/
│   ├── components/
│   │   ├── DataTable.tsx       # Tabla de datos y vista de cards móvil
│   │   ├── Header.tsx          # Cabecera con logo y botones
│   │   ├── LoginForm.tsx       # Formulario de login
│   │   ├── Sidebar.tsx         # Panel lateral con filtros y navegación
│   │   ├── MobileNav.tsx       # Navegación inferior móvil
│   │   ├── ImageModal.tsx      # Modal para ver imágenes
│   │   ├── Toast.tsx           # Notificaciones
│   │   ├── TableViewToggle.tsx # Toggle vista compacta/completa
│   │   └── index.ts            # Exports
│   ├── context/
│   │   └── AuthContext.tsx     # Contexto de autenticación
│   ├── hooks/
│   │   ├── useWeekData.ts      # Hook para datos de semanas
│   │   ├── useSidebar.ts       # Hook para estado del sidebar
│   │   ├── useToast.ts         # Hook para notificaciones
│   │   └── index.ts
│   ├── pages/
│   │   ├── AreaPage.tsx        # Página principal de área (reutilizable)
│   │   ├── Ingenerias.tsx      # Wrapper para Ingenierías
│   │   ├── Biomedicas.tsx      # Wrapper para Biomédicas
│   │   ├── Sociales.tsx        # Wrapper para Sociales
│   │   └── NotFound.tsx        # Página 404
│   ├── services/
│   │   └── api.ts              # Llamadas a Google Apps Script
│   ├── types/
│   │   └── index.ts            # Tipos TypeScript
│   ├── utils/
│   │   └── constants.ts        # URLs y configuración
│   ├── App.tsx                 # Rutas principales
│   ├── main.tsx                # Entry point
│   └── index.css               # Estilos globales
├── api.gs                      # Código del backend (Google Apps Script)
├── vite.config.ts              # Configuración de Vite
├── tsconfig.json               # Configuración TypeScript
└── package.json
```

## Archivos Clave para Modificaciones

### `src/utils/constants.ts`
```typescript
// URL de la API de Google Apps Script
export const API_BASE_URL = 'https://script.google.com/macros/s/[SCRIPT_ID]/exec';

// Enlaces externos (WhatsApp, temarios, etc.)
export const EXTERNAL_LINKS = {
  temario: 'https://sites.google.com/...',
  tutorial: 'https://sites.google.com/...',
  soporte: 'https://wa.link/coi3ki',           // Soporte WhatsApp
  packCepreuna: 'https://wa.link/lb7rpi',      // Inscripciones
  temarioGeneral: 'https://sites.google.com/...',
};
```

### `src/index.css`
Contiene todos los estilos del proyecto:
- Variables CSS (colores por área, breakpoints)
- Estilos del login
- Estilos del header y sidebar
- Estilos de la tabla y cards móvil
- Estilos de botones de acción (PDF, Solucionario, Quiz)
- Media queries para responsive

### `vite.config.ts`
- `base: '/aula-sinapsis/'` - Path base para GitHub Pages
- Plugin proxy para desarrollo local (evita CORS)

## Sistema de Autenticación

### Flujo de Login
1. Usuario ingresa correo
2. Se consulta la hoja USUARIOS en Google Sheets
3. Si existe, retorna: `{ usuario, email, areas: [...], ciclo }`
4. El usuario puede tener acceso a múltiples áreas

### Estructura de Usuario (respuesta de API)
```typescript
interface User {
  email: string;
  usuario: string;
  areas: ('Ingenerias' | 'Biomedicas' | 'Sociales')[];  // Array de áreas
  ciclo: string;
}
```

### Hoja USUARIOS en Google Sheets
| CORREO | USUARIO | AREA | CICLO |
|--------|---------|------|-------|
| juan@gmail.com | Juan Pérez | Ingenerias | INTENSIVO |
| maria@gmail.com | María López | Biomedicas,Sociales | REGULAR |
| admin@gmail.com | Admin | Ingenerias,Biomedicas,Sociales | TODOS |

**Nota:** Para múltiples áreas, separar con coma sin espacios.

## Backend (Google Apps Script)

### URL de la API
```
https://script.google.com/macros/s/AKfycbwyHmnI4nmmYxWvy4yjniQz7mKw2fwMppCOyZUTM7e30oZjXybkqDEKR_tEDQQ16Pl9dA/exec
```

### Endpoints
| Acción | Parámetros | Descripción |
|--------|------------|-------------|
| `?action=login&email=X` | email | Autenticar usuario |
| `?action=weeks` | - | Listar semanas disponibles |
| `?action=data&week=X&area=Y` | week, area | Obtener datos de semana |

### Estructura del Google Sheets
- **Hojas de semanas**: SEMANA 1, SEMANA 2, etc.
- **Hoja USUARIOS**: Registro de usuarios autorizados

### Columnas de cada semana
| CICLO | Curso | Tema | Subtema | Area | PDF CEPRE | Solucionario | Quizizz |
|-------|-------|------|---------|------|-----------|--------------|---------|
| (URL imagen) | Matemática | Álgebra | Ecuaciones | Ingenerias | (URL Drive) | (URL Drive) | (URL Quizizz) |

## Límites y Capacidad

### Google Apps Script (Backend)
| Cuenta | Llamadas/día | Simultáneas |
|--------|--------------|-------------|
| Gmail gratuito | ~20,000 | ~30 |
| Google Workspace | ~100,000 | Mayor |

### Recomendaciones
- **50-100 usuarios activos**: Sin problemas
- **Más usuarios**: Considerar aumentar caché o migrar backend

## Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# El servidor inicia en http://localhost:3000
```

### Proxy en Desarrollo
En desarrollo, las llamadas a `/api` son redirigidas a Google Apps Script mediante un plugin en `vite.config.ts` para evitar problemas de CORS.

## Deploy

### Automático (Recomendado)
Cada push a `main` dispara GitHub Actions que:
1. Instala dependencias
2. Compila el proyecto
3. Despliega a GitHub Pages

### Manual
```bash
# Compilar
npm run build

# El contenido de dist/ se puede desplegar en cualquier hosting
```

## Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilar para producción |
| `npm run preview` | Preview del build |
| `npm run deploy` | Deploy manual con gh-pages |

## Colores por Área

```css
--ingenerias-color: #fd7e14;   /* Naranja */
--biomedicas-color: #20c997;   /* Verde/Teal */
--sociales-color: #6f42c1;     /* Púrpura */
```

## Modificaciones Comunes

### Cambiar enlaces de WhatsApp
Editar `src/utils/constants.ts`:
```typescript
export const EXTERNAL_LINKS = {
  soporte: 'https://wa.link/NUEVO_LINK',
  packCepreuna: 'https://wa.link/OTRO_LINK',
};
```

### Agregar nueva semana
Solo agregar una nueva hoja en Google Sheets con nombre "SEMANA X".

### Cambiar estilos
Editar `src/index.css`. Las clases principales:
- `.login-*` - Estilos del login
- `.sidebar-*` - Estilos del sidebar
- `.modern-table` - Estilos de la tabla
- `.course-card` - Estilos de cards móvil
- `.action-btn` - Botones de PDF, Solución, Quiz

### Agregar nuevo enlace rápido
Editar `src/components/Sidebar.tsx` en la sección "Enlaces Rápidos".

## Soporte

- **WhatsApp Soporte**: https://wa.link/coi3ki
- **Inscripciones**: https://wa.link/lb7rpi

## Historial de Cambios

### v1.0.0 (2025-01)
- Sistema de autenticación multi-área
- Vista responsiva (tabla desktop, cards móvil)
- Filtros por semana y área
- Deploy automático en GitHub Pages
- Integración con Google Apps Script
