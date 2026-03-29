import { useState } from "react";
import { ArrowUpDown } from "lucide-react";
import { scrapOrders } from "@/data/operationsData";
import type { ScrapOrder } from "@/data/operationsData";
import StatusBadge from "@/components/StatusBadge";
import OperationsPageLayout from "@/components/OperationsPageLayout";

const ScrapPage = () => {
  const [items, setItems] = useState<ScrapOrder[]>(scrapOrders);
  const selectedCount = items.filter((i) => i.selected).length;

  const toggleSelect = (id: string) =>
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, selected: !item.selected } : item)));
  const toggleAll = () => {
    const all = items.every((i) => i.selected);
    setItems((prev) => prev.map((item) => ({ ...item, selected: !all })));
  };

  return (
    <OperationsPageLayout title="Scrap Orders" selectedCount={selectedCount} totalCount={items.length}>
      <table className="w-full text-[12px]">
        <thead className="bg-muted/50 sticky top-0">
          <tr className="border-b border-border">
            <th className="w-8 px-2 py-2"><input type="checkbox" className="rounded border-border" checked={items.every((i) => i.selected)} onChange={toggleAll} /></th>
            <th className="odoo-table-header text-left px-2 py-2"><span className="flex items-center gap-1">Reference <ArrowUpDown className="w-3 h-3" /></span></th>
            <th className="odoo-table-header text-left px-2 py-2">Product</th>
            <th className="odoo-table-header text-right px-2 py-2">Quantity</th>
            <th className="odoo-table-header text-left px-2 py-2">Source Location</th>
            <th className="odoo-table-header text-left px-2 py-2">Scrap Location</th>
            <th className="odoo-table-header text-left px-2 py-2">Date</th>
            <th className="odoo-table-header text-center px-2 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className={`border-b border-border transition-colors cursor-pointer ${item.selected ? "bg-[hsl(var(--odoo-row-selected))]" : "hover:bg-[hsl(var(--odoo-row-hover))]"}`}>
              <td className="px-2 py-1.5"><input type="checkbox" className="rounded border-border" checked={item.selected || false} onChange={() => toggleSelect(item.id)} /></td>
              <td className="px-2 py-1.5 font-medium text-odoo-info">{item.reference}</td>
              <td className="px-2 py-1.5 text-foreground">{item.product}</td>
              <td className="px-2 py-1.5 text-right text-foreground">{item.quantity.toFixed(2)}</td>
              <td className="px-2 py-1.5 text-foreground">{item.sourceLocation}</td>
              <td className="px-2 py-1.5 text-foreground">{item.scrapLocation}</td>
              <td className="px-2 py-1.5 text-foreground">{item.date}</td>
              <td className="px-2 py-1.5 text-center"><StatusBadge status={item.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </OperationsPageLayout>
  );
};

export default ScrapPage;
