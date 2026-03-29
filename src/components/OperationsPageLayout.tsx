import { useState, ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type OperationsPageLayoutProps = {
  title: string;
  actionButtons?: ReactNode;
  selectedCount: number;
  totalCount: number;
  children: ReactNode;
};

const Settings2Icon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
  </svg>
);

const OperationsPageLayout = ({
  title,
  actionButtons,
  selectedCount,
  totalCount,
  children,
}: OperationsPageLayoutProps) => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex items-center gap-1.5 px-4 py-2 border-b border-border bg-card">
        <button className="odoo-btn odoo-btn-primary">Создать</button>
        {actionButtons}
        <span className="ml-3 text-[13px] text-foreground font-medium">{title}</span>
        <div className="flex-1" />
        {selectedCount > 0 && (
          <span className="odoo-badge bg-primary/10 text-primary border border-primary/20">
            {selectedCount} выбрано ×
          </span>
        )}
        <button className="odoo-btn odoo-btn-secondary flex items-center gap-1">
          <Settings2Icon /> Действия
        </button>
        <span className="text-[12px] text-muted-foreground ml-2">
          1-{totalCount} / {totalCount}
        </span>
        <button className="p-1 hover:bg-muted rounded text-muted-foreground">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button className="p-1 hover:bg-muted rounded text-muted-foreground">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  );
};

export default OperationsPageLayout;
