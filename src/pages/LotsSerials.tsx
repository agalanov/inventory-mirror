import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { lotsSerials, LotSerial } from "@/data/productsData";
import OperationsPageLayout from "@/components/OperationsPageLayout";

const LotsSerialsPage = () => {
  const [items, setItems] = useState<LotSerial[]>(lotsSerials);

  const selectedCount = items.filter((i) => i.selected).length;

  const toggleAll = (checked: boolean) => {
    setItems(items.map((i) => ({ ...i, selected: checked })));
  };

  const toggleOne = (id: string) => {
    setItems(items.map((i) => (i.id === id ? { ...i, selected: !i.selected } : i)));
  };

  return (
    <OperationsPageLayout
      title="Партии / Серийные номера"
      totalCount={items.length}
      selectedCount={selectedCount}
    >
      <table className="w-full text-[13px]">
        <thead>
          <tr className="border-b border-border bg-muted/50 text-muted-foreground">
            <th className="w-10 px-3 py-2">
              <Checkbox
                checked={selectedCount === items.length && items.length > 0}
                onCheckedChange={(v) => toggleAll(!!v)}
              />
            </th>
            <th className="px-3 py-2 text-left font-medium">Партия/Серийный №</th>
            <th className="px-3 py-2 text-left font-medium">Товар</th>
            <th className="px-3 py-2 text-left font-medium">Внутр. ссылка</th>
            <th className="px-3 py-2 text-left font-medium">Дата создания</th>
            <th className="px-3 py-2 text-left font-medium">Срок годности</th>
            <th className="px-3 py-2 text-right font-medium">В наличии</th>
            <th className="px-3 py-2 text-left font-medium">Местоположение</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={item.id}
              className={`border-b border-border hover:bg-muted/30 cursor-pointer ${item.selected ? "bg-primary/5" : ""}`}
            >
              <td className="px-3 py-2">
                <Checkbox checked={item.selected} onCheckedChange={() => toggleOne(item.id)} />
              </td>
              <td className="px-3 py-2 text-primary font-medium">{item.name}</td>
              <td className="px-3 py-2">{item.product}</td>
              <td className="px-3 py-2 text-muted-foreground">[{item.internalRef}]</td>
              <td className="px-3 py-2">{item.creationDate}</td>
              <td className="px-3 py-2 text-muted-foreground">{item.expirationDate || "—"}</td>
              <td className="px-3 py-2 text-right font-medium">{item.onHand.toFixed(2)}</td>
              <td className="px-3 py-2">{item.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </OperationsPageLayout>
  );
};

export default LotsSerialsPage;
