import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { products, Product } from "@/data/productsData";
import OperationsPageLayout from "@/components/OperationsPageLayout";

const typeLabels: Record<string, string> = {
  storable: "Складируемый",
  consumable: "Расходный",
  service: "Услуга",
};

const ProductsPage = () => {
  const [items, setItems] = useState<Product[]>(products);

  const selectedCount = items.filter((i) => i.selected).length;

  const toggleAll = (checked: boolean) => {
    setItems(items.map((i) => ({ ...i, selected: checked })));
  };

  const toggleOne = (id: string) => {
    setItems(items.map((i) => (i.id === id ? { ...i, selected: !i.selected } : i)));
  };

  return (
    <OperationsPageLayout
      title="Товары"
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
            <th className="px-3 py-2 text-left font-medium">Внутр. ссылка</th>
            <th className="px-3 py-2 text-left font-medium">Наименование</th>
            <th className="px-3 py-2 text-left font-medium">Категория</th>
            <th className="px-3 py-2 text-left font-medium">Тип</th>
            <th className="px-3 py-2 text-left font-medium">Теги</th>
            <th className="px-3 py-2 text-left font-medium">Ответственный</th>
            <th className="px-3 py-2 text-right font-medium">Себестоимость</th>
            <th className="px-3 py-2 text-right font-medium">Цена продажи</th>
            <th className="px-3 py-2 text-right font-medium">В наличии</th>
            <th className="px-3 py-2 text-right font-medium">Прогноз</th>
            <th className="px-3 py-2 text-left font-medium">Ед. изм.</th>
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
              <td className="px-3 py-2 text-primary font-medium">[{item.internalRef}]</td>
              <td className="px-3 py-2">{item.name}</td>
              <td className="px-3 py-2 text-muted-foreground">{item.category}</td>
              <td className="px-3 py-2">{typeLabels[item.type]}</td>
              <td className="px-3 py-2">
                <div className="flex gap-1 flex-wrap">
                  {item.tags.map((tag) => (
                    <span key={tag} className="px-1.5 py-0.5 bg-muted rounded text-[11px]">{tag}</span>
                  ))}
                </div>
              </td>
              <td className="px-3 py-2 text-muted-foreground">{item.responsible}</td>
              <td className="px-3 py-2 text-right">{item.cost.toFixed(2)}</td>
              <td className="px-3 py-2 text-right">{item.salesPrice.toFixed(2)}</td>
              <td className={`px-3 py-2 text-right font-medium ${item.onHand <= 0 ? "text-destructive" : ""}`}>
                {item.type === "service" ? "—" : item.onHand.toFixed(2)}
              </td>
              <td className={`px-3 py-2 text-right font-medium ${item.forecast < 0 ? "text-destructive" : ""}`}>
                {item.type === "service" ? "—" : item.forecast.toFixed(2)}
              </td>
              <td className="px-3 py-2">{item.unitOfMeasure}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </OperationsPageLayout>
  );
};

export default ProductsPage;
