import type { WeekRowData } from '../types';
import { HIDDEN_COLUMNS_MOBILE, AREA_DISPLAY_NAMES } from '../utils/constants';

interface DataTableProps {
  data: WeekRowData[];
  headers: string[];
  isLoading: boolean;
  viewMode: 'compact' | 'full';
  isMobile: boolean;
  onImageClick: (url: string) => void;
}

export function DataTable({
  data,
  headers,
  isLoading,
  viewMode,
  isMobile,
  onImageClick,
}: DataTableProps) {
  const shouldHideColumn = (header: string): boolean => {
    if (!isMobile) return false;
    if (viewMode === 'full') return false;
    return HIDDEN_COLUMNS_MOBILE.includes(header);
  };

  const getRowClass = (area: string): string => {
    const normalizedArea = area.toLowerCase();
    if (normalizedArea.includes('biomed')) return 'tr-biomedicas';
    if (normalizedArea.includes('ingen')) return 'tr-ingenerias';
    if (normalizedArea.includes('social')) return 'tr-sociales';
    return '';
  };

  const getCardClass = (area: string): string => {
    const normalizedArea = area.toLowerCase();
    if (normalizedArea.includes('biomed')) return 'card-biomedicas';
    if (normalizedArea.includes('ingen')) return 'card-ingenerias';
    if (normalizedArea.includes('social')) return 'card-sociales';
    return '';
  };

  const getBadgeClass = (area: string): string => {
    const normalizedArea = area.toLowerCase();
    if (normalizedArea.includes('biomed')) return 'badge-biomedicas';
    if (normalizedArea.includes('ingen')) return 'badge-ingenerias';
    if (normalizedArea.includes('social')) return 'badge-sociales';
    return '';
  };

  // Iconos para los encabezados
  const getHeaderIcon = (header: string): string => {
    const icons: Record<string, string> = {
      'NOMBRE': 'bi-hash',
      'Curso': 'bi-book',
      'PDF CEPRE': 'bi-file-earmark-pdf',
      'Solucionario': 'bi-journal-check',
      'Quizizz': 'bi-controller',
      'Area': 'bi-diagram-3',
      'Área': 'bi-diagram-3',
      'CICLO': 'bi-image',
      'Tema': 'bi-bookmark',
      'Subtema': 'bi-tag',
    };
    return icons[header] || 'bi-circle';
  };

  const renderCell = (header: string, value: string, _row: WeekRowData) => {
    const strValue = String(value || '');

    // Columna de imagen (CICLO)
    if (header === 'CICLO' && strValue.startsWith('http')) {
      return (
        <img
          src={strValue}
          alt="Ciclo"
          className="img-thumbnail"
          onClick={() => onImageClick(strValue)}
          loading="lazy"
        />
      );
    }

    // Columna de Área
    if (header === 'Area' || header === 'Área') {
      const badgeClass = getBadgeClass(strValue);
      const displayName = AREA_DISPLAY_NAMES[strValue] || strValue;
      return (
        <span className={`badge-area ${badgeClass}`}>
          {displayName}
        </span>
      );
    }

    // PDF CEPRE
    if (header === 'PDF CEPRE' && strValue.startsWith('https://drive.google')) {
      return (
        <a
          href={strValue}
          className="action-btn btn-pdf-cepre"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="bi bi-file-earmark-pdf"></i>
          <span>PDF</span>
        </a>
      );
    }

    // Solucionario
    if (header === 'Solucionario' && strValue.startsWith('https://drive.google')) {
      return (
        <a
          href={strValue}
          className="action-btn btn-solucionario"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="bi bi-journal-check"></i>
          <span>Solución</span>
        </a>
      );
    }

    // Quizizz
    if (header === 'Quizizz' && strValue.startsWith('https:')) {
      return (
        <a
          href={strValue}
          className="action-btn btn-quizizz"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="bi bi-controller"></i>
          <span>Quiz</span>
        </a>
      );
    }

    // Texto normal
    return strValue;
  };

  if (isLoading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="no-data">
        <i className="bi bi-inbox"></i>
        <p>No hay datos disponibles para esta semana</p>
      </div>
    );
  }

  // Vista de tarjetas para móvil (modo compacto)
  if (isMobile && viewMode === 'compact') {
    return (
      <div className="cards-container">
        {data.map((row, rowIndex) => {
          const area = row.Area || row['Área'] || '';
          const curso = row.Curso || '';
          const tema = row.Tema || '';
          const subtema = row.Subtema || '';
          const cicloImg = row.CICLO || '';

          return (
            <div key={rowIndex} className={`course-card ${getCardClass(area)}`}>
              <div className="card-header-row">
                {cicloImg && cicloImg.startsWith('http') && (
                  <img
                    src={cicloImg}
                    alt="Ciclo"
                    className="card-ciclo-img"
                    onClick={() => onImageClick(cicloImg)}
                    loading="lazy"
                  />
                )}
                <div className="card-title-section">
                  <h3 className="card-curso">{curso}</h3>
                  <span className={`badge-area ${getBadgeClass(area)}`}>
                    {AREA_DISPLAY_NAMES[area] || area}
                  </span>
                </div>
              </div>

              <div className="card-content">
                {tema && (
                  <div className="card-field">
                    <span className="card-label">Tema:</span>
                    <span className="card-value">{tema}</span>
                  </div>
                )}
                {subtema && (
                  <div className="card-field">
                    <span className="card-label">Subtema:</span>
                    <span className="card-value">{subtema}</span>
                  </div>
                )}
              </div>

              <div className="card-actions">
                {row['PDF CEPRE'] && String(row['PDF CEPRE']).startsWith('https://drive.google') && (
                  <a
                    href={String(row['PDF CEPRE'])}
                    className="action-btn btn-pdf-cepre"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="bi bi-file-earmark-pdf"></i>
                    <span>PDF</span>
                  </a>
                )}
                {row.Solucionario && String(row.Solucionario).startsWith('https://drive.google') && (
                  <a
                    href={String(row.Solucionario)}
                    className="action-btn btn-solucionario"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="bi bi-journal-check"></i>
                    <span>Solución</span>
                  </a>
                )}
                {row.Quizizz && String(row.Quizizz).startsWith('https:') && (
                  <a
                    href={String(row.Quizizz)}
                    className="action-btn btn-quizizz"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="bi bi-controller"></i>
                    <span>Quiz</span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Vista de tabla para desktop o modo full en móvil
  return (
    <div className={`table-responsive ${viewMode === 'full' ? 'full-view' : ''}`}>
      <table className="modern-table">
        <thead>
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className={shouldHideColumn(header) ? 'hide-on-mobile' : ''}
              >
                <i className={`bi ${getHeaderIcon(header)}`}></i>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => {
            const area = row.Area || row['Área'] || '';
            return (
              <tr key={rowIndex} className={getRowClass(area)}>
                {headers.map((header) => (
                  <td
                    key={`${rowIndex}-${header}`}
                    className={shouldHideColumn(header) ? 'hide-on-mobile' : ''}
                  >
                    {renderCell(header, row[header], row)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
