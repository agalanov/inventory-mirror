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
    <OperationsPageLayout title="Списание" selectedCount={selectedCount} totalCount={items.length}>
      <table className="w-full text-[12px]">
        <thead className="bg-muted/50 sticky top-0">
          <tr className="border-b border-border">
            <th className="w-8 px-2 py-2"><input type="checkbox" className="rounded border-border" checked={items.every((i) => i.selected)} onChange={toggleAll} /></th>
            <th className="odoo-table-header text-left px-2 py-2"><span className="flex items-center gap-1">Ссылка <ArrowUpDown className="w-3 h-3" /></span></th>
            <th className="odoo-table-header text-left px-2 py-2">Товар</th>
            <th className="odoo-table-header text-right px-2 py-2">Количество</th>
            <th className="odoo-table-header text-left px-2 py-2">Исходное местоположение</th>
            <th className="odoo-table-header text-left px-2 py-2">Местоположение списания</th>
            <th className="odoo-table-header text-left px-2 py-2">Дата</th>
            <th className="odoo-table-header text-center px-2 py-2">Статус</th>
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
