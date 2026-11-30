import { ChevronLeft, ChevronRight, X } from "lucide-react";

export function CollapsibleSidebar({
  ariaLabel,
  brand,
  collapsed,
  mobileOpen,
  onClose,
  onToggleCollapse,
  children,
}) {
  return (
    <>
      <aside
        className={`sidebar${collapsed ? " sidebar-collapsed" : ""}${mobileOpen ? " sidebar-open" : ""}`}
        aria-label={ariaLabel}
      >
        <div className="brand">
          {brand}
          <button
            type="button"
            className="sidebar-collapse-toggle icon-btn"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
          <button
            type="button"
            className="mobile-close icon-btn"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </aside>
      {mobileOpen && (
        <button
          type="button"
          className="scrim"
          aria-label="Close navigation"
          onClick={onClose}
        />
      )}
    </>
  );
}
