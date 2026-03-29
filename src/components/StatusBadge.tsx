import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  status: string;
};

const statusStyles: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  waiting: "bg-odoo-warning/15 text-odoo-warning",
  ready: "bg-odoo-info/15 text-odoo-info",
  done: "bg-odoo-success/15 text-odoo-success",
  cancelled: "bg-destructive/15 text-destructive",
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
  return (
    <span
      className={cn(
        "odoo-badge capitalize",
        statusStyles[status] || statusStyles.draft
      )}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
