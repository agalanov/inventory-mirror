import { useState } from "react";
import { ArrowUpDown, ChevronLeft, ChevronRight, BarChart3 } from "lucide-react";
import { inventoryItems } from "@/data/inventoryData";
import type { InventoryItem } from "@/data/inventoryData";

const InventoryTable = () => {
  const [items, setItems] = useState<InventoryItem[]>(inventoryItems);

  const selectedCount = items.filter(i => i.selected).length;

  const toggleSelect = (id: string) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const toggleAll = () => {
    const allSelected = items.every(i => i.selected);
    setItems(prev => prev.map(item => ({ ...item, selected: !allSelected })));
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Action bar */}
      <div className="flex items-center gap-1.5 px-4 py-2 border-b border-border bg-card">
        <button className="odoo-btn odoo-btn-primary">Создать</button>
        <button className="odoo-btn odoo-btn-action">Заказать</button>
        <button className="odoo-btn bg-odoo-warning text-primary-foreground border-odoo-warning hover:opacity-90">Отложить</button>
        <button className="odoo-btn odoo-btn-secondary">Заказать до макс.</button>

        <span className="ml-3 text-[13px] text-foreground font-medium">Пополнение</span>

        <div className="flex-1" />

        {selectedCount > 0 && (
          <span className="odoo-badge bg-primary/10 text-primary border border-primary/20">
            {selectedCount} выбрано ×
          </span>
        )}

        <button className="odoo-btn odoo-btn-secondary flex items-center gap-1">
          <Settings2Icon /> Действия
        </button>

        <span className="text-[12px] text-muted-foreground ml-2">1-{items.length} / {items.length}</span>
        <button className="p-1 hover:bg-muted rounded text-muted-foreground"><ChevronLeft className="w-4 h-4" /></button>
        <button className="p-1 hover:bg-muted rounded text-muted-foreground"><ChevronRight className="w-4 h-4" /></button>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-[12px]">
          <thead className="bg-muted/50 sticky top-0">
            <tr className="border-b border-border">
              <th className="w-8 px-2 py-2">
                <input
                  type="checkbox"
                  className="rounded border-border"
                  checked={items.every(i => i.selected)}
                  onChange={toggleAll}
                />
              </th>
              <th className="odoo-table-header text-left px-2 py-2">
                <span className="flex items-center gap-1">Товар <ArrowUpDown className="w-3 h-3" /></span>
              </th>
              <th className="odoo-table-header text-left px-2 py-2">Местоположение</th>
              <th className="odoo-table-header text-right px-2 py-2">В наличии</th>
              <th className="odoo-table-header text-right px-2 py-2">Прогноз</th>
              <th className="odoo-table-header text-center px-2 py-2"></th>
              <th className="odoo-table-header text-left px-2 py-2">Маршрут</th>
              <th className="odoo-table-header text-right px-2 py-2">Мин.</th>
              <th className="odoo-table-header text-right px-2 py-2">Макс.</th>
              <th className="odoo-table-header text-right px-2 py-2">К заказу</th>
              <th className="odoo-table-header text-right px-2 py-2 w-[280px]"></th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr
                key={item.id}
                className={`border-b border-border transition-colors cursor-pointer ${
                  item.selected ? "bg-[hsl(var(--odoo-row-selected))]" : "hover:bg-[hsl(var(--odoo-row-hover))]"
                }`}
              >
                <td className="px-2 py-1.5">
                  <input
                    type="checkbox"
                    className="rounded border-border"
                    checked={item.selected || false}
                    onChange={() => toggleSelect(item.id)}
                  />
                </td>
                <td className="px-2 py-1.5 font-medium text-odoo-info">{item.product}</td>
                <td className="px-2 py-1.5 text-foreground">{item.location}</td>
                <td className="px-2 py-1.5 text-right text-foreground">{item.onHand.toFixed(2)}</td>
                <td className={`px-2 py-1.5 text-right ${item.forecast < 0 ? "text-destructive font-medium" : "text-foreground"}`}>
                  {item.forecast.toFixed(2)}
                </td>
                <td className="px-2 py-1.5 text-center">
                  <BarChart3 className="w-4 h-4 text-odoo-info inline-block" />
                </td>
                <td className="px-2 py-1.5 text-foreground">{item.route === "Buy" ? "Покупка" : item.route === "Manufacture" ? "Производство" : item.route}</td>
                <td className="px-2 py-1.5 text-right text-foreground">{item.min.toFixed(2)}</td>
                <td className="px-2 py-1.5 text-right text-foreground">{item.max.toFixed(2)}</td>
                <td className="px-2 py-1.5 text-right font-medium text-foreground">{item.toOrder.toFixed(2)}</td>
                <td className="px-2 py-1.5 text-right">
                  <div className="flex items-center justify-end gap-1">
                    {item.toOrder > 0 && (
                      <>
                        <button className="text-[11px] text-odoo-teal hover:underline">Заказать</button>
                        <button className="text-[11px] text-muted-foreground hover:underline">Автоматизировать</button>
                        <button className="text-[11px] text-muted-foreground hover:underline">Отложить</button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Settings2Icon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
  </svg>
);

export default InventoryTable;
