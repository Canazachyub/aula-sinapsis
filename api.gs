/**
 * API REST para Aula Virtual SINAPSIS
 * Este archivo debe desplegarse como Web App en Google Apps Script
 *
 * Endpoints disponibles:
 * - GET ?action=weeks           → Lista de semanas disponibles
 * - GET ?action=data&week=X     → Datos de una semana específica
 * - GET ?action=login&email=X   → Validar usuario por correo
 * - GET ?action=users           → Lista de usuarios (admin only)
 */

// ID del Spreadsheet
const SPREADSHEET_ID = '1q0-d4tGQk3DkhfuUz_yr_8U2FV09ZvkJ9ODt3AI9lR0';

/**
 * Manejador principal de requests GET
 */
function doGet(e) {
  const action = e.parameter.action || 'weeks';

  let result;

  try {
    switch (action) {
      case 'weeks':
        result = getWeeksList();
        break;
      case 'data':
        const week = e.parameter.week || 'SEMANA 1';
        const area = e.parameter.area || 'TODAS';
        result = getWeekData(week, area);
        break;
      case 'login':
        const email = e.parameter.email || '';
        result = validateUser(email);
        break;
      case 'users':
        result = getUsersList();
        break;
      default:
        result = { success: false, error: 'Acción no válida' };
    }
  } catch (error) {
    result = { success: false, error: error.toString() };
  }

  return createJsonResponse(result);
}

/**
 * Crea una respuesta JSON con CORS habilitado
 */
function createJsonResponse(data) {
  const output = ContentService.createTextOutput(JSON.stringify(data));
  output.setMimeType(ContentService.MimeType.JSON);
  return output;
}

/**
 * Obtiene la lista de semanas disponibles (hojas que comienzan con "SEMANA")
 */
function getWeeksList() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheets = ss.getSheets();

  const weeks = sheets
    .map(sheet => sheet.getName())
    .filter(name => name.toUpperCase().startsWith('SEMANA'))
    .sort((a, b) => {
      const numA = parseInt(a.replace(/\D/g, '')) || 0;
      const numB = parseInt(b.replace(/\D/g, '')) || 0;
      return numA - numB;
    });

  return {
    success: true,
    weeks: weeks,
    total: weeks.length
  };
}

/**
 * Obtiene los datos de una semana específica
 */
function getWeekData(weekName, area) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName(weekName);

  if (!sheet) {
    return {
      success: false,
      error: `No se encontró la hoja: ${weekName}`
    };
  }

  const data = sheet.getDataRange().getValues();

  if (data.length === 0) {
    return {
      success: true,
      weekName: weekName,
      area: area,
      headers: [],
      data: []
    };
  }

  const headers = data[0];
  const areaColumnIndex = headers.findIndex(h =>
    String(h).toLowerCase() === 'area'
  );

  // Convertir filas a objetos
  const rows = [];
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const rowObj = {};

    for (let j = 0; j < headers.length; j++) {
      rowObj[headers[j]] = row[j] || '';
    }

    // Filtrar por área si no es "TODAS"
    if (area === 'TODAS' || areaColumnIndex === -1) {
      rows.push(rowObj);
    } else {
      const rowArea = String(row[areaColumnIndex] || '').trim();
      if (rowArea.toLowerCase() === area.toLowerCase()) {
        rows.push(rowObj);
      }
    }
  }

  return {
    success: true,
    weekName: weekName,
    area: area,
    headers: headers,
    data: rows,
    total: rows.length
  };
}

/**
 * Valida un usuario por su correo electrónico
 * MODIFICADO: Ahora agrupa todas las áreas del usuario
 */
function validateUser(email) {
  if (!email || email.trim() === '') {
    return {
      success: false,
      error: 'El correo electrónico es requerido',
      authenticated: false
    };
  }

  const normalizedEmail = email.trim().toLowerCase();

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const usersSheet = ss.getSheetByName('USUARIOS');

  if (!usersSheet) {
    return {
      success: false,
      error: 'No se encontró la hoja de usuarios',
      authenticated: false
    };
  }

  const data = usersSheet.getDataRange().getValues();

  if (data.length <= 1) {
    return {
      success: false,
      error: 'No hay usuarios registrados',
      authenticated: false
    };
  }

  const headers = data[0];

  // Encontrar índices de columnas
  const emailIndex = headers.findIndex(h =>
    String(h).toLowerCase().includes('correo') ||
    String(h).toLowerCase() === 'email'
  );
  const userIndex = headers.findIndex(h =>
    String(h).toLowerCase() === 'usuario' ||
    String(h).toLowerCase() === 'nombre'
  );
  const areaIndex = headers.findIndex(h =>
    String(h).toLowerCase() === 'area' ||
    String(h).toLowerCase() === 'área'
  );
  const cicloIndex = headers.findIndex(h =>
    String(h).toLowerCase() === 'ciclo'
  );

  if (emailIndex === -1) {
    return {
      success: false,
      error: 'No se encontró la columna de correo',
      authenticated: false
    };
  }

  // Buscar TODAS las filas del usuario por correo
  const userAreas = [];
  let userName = '';
  let userCiclo = '';

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const rowEmail = String(row[emailIndex] || '').trim().toLowerCase();

    if (rowEmail === normalizedEmail) {
      // Capturar nombre y ciclo de la primera coincidencia
      if (!userName && userIndex >= 0) {
        userName = String(row[userIndex] || '');
      }
      if (!userCiclo && cicloIndex >= 0) {
        userCiclo = String(row[cicloIndex] || '');
      }

      // Agregar área normalizada si existe
      if (areaIndex >= 0) {
        const area = normalizeAreaName(String(row[areaIndex] || ''));
        if (area && !userAreas.includes(area)) {
          userAreas.push(area);
        }
      }
    }
  }

  // Si encontramos al usuario
  if (userAreas.length > 0) {
    const user = {
      email: normalizedEmail,
      usuario: userName,
      areas: userAreas, // Array de áreas
      ciclo: userCiclo,
      // Para compatibilidad, mantener 'area' como la primera
      area: userAreas[0]
    };

    return {
      success: true,
      authenticated: true,
      user: user,
      message: `Bienvenido ${user.usuario || user.email}`
    };
  }

  return {
    success: true,
    authenticated: false,
    error: 'Usuario no encontrado. Verifica tu correo electrónico.',
    message: 'El correo no está registrado en el sistema'
  };
}

/**
 * Normaliza el nombre del área
 */
function normalizeAreaName(area) {
  const normalizedArea = String(area || '').trim().toLowerCase();

  if (normalizedArea.includes('biomed') || normalizedArea.includes('bio')) {
    return 'Biomedicas';
  }
  if (normalizedArea.includes('ingen') || normalizedArea.includes('ing')) {
    return 'Ingenerias';
  }
  if (normalizedArea.includes('social') || normalizedArea.includes('soc')) {
    return 'Sociales';
  }

  // Si no coincide y no está vacío, devolver el valor original con primera letra mayúscula
  if (area && area.trim()) {
    return area.charAt(0).toUpperCase() + area.slice(1).toLowerCase();
  }

  return '';
}

/**
 * Obtiene la lista de todos los usuarios (solo para administración)
 */
function getUsersList() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const usersSheet = ss.getSheetByName('USUARIOS');

  if (!usersSheet) {
    return {
      success: false,
      error: 'No se encontró la hoja de usuarios'
    };
  }

  const data = usersSheet.getDataRange().getValues();

  if (data.length <= 1) {
    return {
      success: true,
      users: [],
      total: 0
    };
  }

  const headers = data[0];
  const users = [];

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const userObj = {};

    for (let j = 0; j < headers.length; j++) {
      userObj[headers[j]] = row[j] || '';
    }

    users.push(userObj);
  }

  return {
    success: true,
    headers: headers,
    users: users,
    total: users.length
  };
}

/**
 * Función de prueba para verificar la conexión
 */
function testConnection() {
  const result = getWeeksList();
  Logger.log(JSON.stringify(result, null, 2));

  const userData = validateUser('canazach12@gmail.com');
  Logger.log(JSON.stringify(userData, null, 2));
}

/**
 * Configuración inicial - ejecutar una vez para configurar triggers si es necesario
 */
function setup() {
  Logger.log('API REST configurada correctamente');
  Logger.log('Spreadsheet ID: ' + SPREADSHEET_ID);

  const weeks = getWeeksList();
  Logger.log('Semanas disponibles: ' + weeks.weeks.join(', '));
}
