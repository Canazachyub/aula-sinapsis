interface TableViewToggleProps {
  viewMode: 'compact' | 'full';
  onToggle: () => void;
}

export function TableViewToggle({ viewMode, onToggle }: TableViewToggleProps) {
  const isFullView = viewMode === 'full';

  return (
    <div className="table-view-toggle">
      <div className="toggle-label">
        <i className="bi bi-table"></i>
        <span>Vista de tabla</span>
      </div>
      <div
        className={`toggle-switch ${isFullView ? 'active' : ''}`}
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            onToggle();
          }
        }}
      >
        <div className="toggle-slider"></div>
      </div>
      <span className="toggle-text">
        {isFullView ? 'Completa' : 'Compacta'}
      </span>
    </div>
  );
}
