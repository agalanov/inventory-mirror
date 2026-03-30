import { useState, useMemo } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { products as allProducts, Product } from "@/data/productsData";
import ProductsSidebar from "@/components/ProductsSidebar";
import ProductSearchBar from "@/components/ProductSearchBar";
import ProductKanbanCard from "@/components/ProductKanbanCard";
import {
  ChevronLeft,
  ChevronRight,
  List,
  LayoutGrid,
  ChevronDown,
} from "lucide-react";

const typeLabels: Record<string, string> = {
  storable: "Складируемый",
  consumable: "Расходный",
  service: "Услуга",
};

const ITEMS_PER_PAGE = 10;

const ProductsPage = () => {
  const [items, setItems] = useState<Product[]>(allProducts);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [groupBy, setGroupBy] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "kanban">("list");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTags, setSearchTags] = useState<{ id: string; label: string }[]>([]);

  // Filter logic
  const filteredItems = useMemo(() => {
    let result = items;

    // Text search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.internalRef.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sidebar filters
    activeFilters.forEach((f) => {
      switch (f) {
        case "storable":
          result = result.filter((p) => p.type === "storable");
          break;
        case "consumable":
          result = result.filter((p) => p.type === "consumable");
          break;
        case "service":
          result = result.filter((p) => p.type === "service");
          break;
        case "cat_furniture":
          result = result.filter((p) => p.category.startsWith("Мебель"));
          break;
        case "cat_accessories":
          result = result.filter((p) => p.category.startsWith("Аксессуары"));
          break;
        case "cat_electronics":
          result = result.filter((p) => p.category.startsWith("Электроника"));
          break;
        case "cat_office":
          result = result.filter((p) => p.category.startsWith("Офис"));
          break;
        case "cat_services":
          result = result.filter((p) => p.category.startsWith("Услуги"));
          break;
        case "in_stock":
          result = result.filter((p) => p.onHand > 0);
          break;
        case "out_of_stock":
          result = result.filter((p) => p.onHand <= 0);
          break;
        case "negative_forecast":
          result = result.filter((p) => p.forecast < 0);
          break;
      }
    });

    return result;
  }, [items, searchQuery, activeFilters]);

  // Pagination
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Grouping
  const groupedItems = useMemo(() => {
    if (!groupBy) return null;
    const groups: Record<string, Product[]> = {};
    const source = viewMode === "list" ? paginatedItems : filteredItems;
    source.forEach((p) => {
      let key = "";
      switch (groupBy) {
        case "type":
          key = typeLabels[p.type];
          break;
        case "category":
          key = p.category;
          break;
        case "responsible":
          key = p.responsible;
          break;
      }
      if (!groups[key]) groups[key] = [];
      groups[key].push(p);
    });
    return groups;
  }, [groupBy, paginatedItems, filteredItems, viewMode]);

  const selectedCount = items.filter((i) => i.selected).length;

  const toggleAll = (checked: boolean) => {
    const ids = new Set(paginatedItems.map((i) => i.id));
    setItems(items.map((i) => (ids.has(i.id) ? { ...i, selected: checked } : i)));
  };

  const toggleOne = (id: string) => {
    setItems(items.map((i) => (i.id === id ? { ...i, selected: !i.selected } : i)));
  };

  const toggleFilter = (value: string) => {
    setActiveFilters((prev) =>
      prev.includes(value) ? prev.filter((f) => f !== value) : [...prev, value]
    );
    setCurrentPage(1);
  };

  const removeTag = (id: string) => {
    setSearchTags((prev) => prev.filter((t) => t.id !== id));
  };

  const allOnPageSelected =
    paginatedItems.length > 0 && paginatedItems.every((i) => i.selected);

  const startItem = (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, filteredItems.length);

  const renderListTable = (rows: Product[]) => (
    <table className="w-full text-[13px]">
      <thead>
        <tr className="border-b border-border bg-muted/50 text-muted-foreground">
          <th className="w-10 px-3 py-2">
            <Checkbox
              checked={allOnPageSelected}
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
        {rows.map((item) => (
          <tr
            key={item.id}
            className={`border-b border-border hover:bg-muted/30 cursor-pointer ${
              item.selected ? "bg-primary/5" : ""
            }`}
          >
            <td className="px-3 py-2">
              <Checkbox
                checked={item.selected}
                onCheckedChange={() => toggleOne(item.id)}
              />
            </td>
            <td className="px-3 py-2 text-primary font-medium">
              [{item.internalRef}]
            </td>
            <td className="px-3 py-2">{item.name}</td>
            <td className="px-3 py-2 text-muted-foreground">{item.category}</td>
            <td className="px-3 py-2">{typeLabels[item.type]}</td>
            <td className="px-3 py-2">
              <div className="flex gap-1 flex-wrap">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-1.5 py-0.5 bg-muted rounded text-[11px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </td>
            <td className="px-3 py-2 text-muted-foreground">
              {item.responsible}
            </td>
            <td className="px-3 py-2 text-right">
              {item.cost.toLocaleString("ru-RU", { minimumFractionDigits: 2 })}
            </td>
            <td className="px-3 py-2 text-right">
              {item.salesPrice.toLocaleString("ru-RU", { minimumFractionDigits: 2 })}
            </td>
            <td
              className={`px-3 py-2 text-right font-medium ${
                item.onHand <= 0 ? "text-destructive" : ""
              }`}
            >
              {item.type === "service"
                ? "—"
                : item.onHand.toLocaleString("ru-RU", { minimumFractionDigits: 2 })}
            </td>
            <td
              className={`px-3 py-2 text-right font-medium ${
                item.forecast < 0 ? "text-destructive" : ""
              }`}
            >
              {item.type === "service"
                ? "—"
                : item.forecast.toLocaleString("ru-RU", { minimumFractionDigits: 2 })}
            </td>
            <td className="px-3 py-2">{item.unitOfMeasure}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const renderKanbanGrid = (cards: Product[]) => (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 p-4">
      {cards.map((product) => (
        <ProductKanbanCard key={product.id} product={product} />
      ))}
    </div>
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Top action bar */}
      <div className="flex items-center gap-1.5 px-4 py-2 border-b border-border bg-card">
        <button className="odoo-btn odoo-btn-primary">Создать</button>
        <span className="ml-3 text-[13px] text-foreground font-medium">Товары</span>
        <div className="flex-1" />

        {selectedCount > 0 && (
          <span className="odoo-badge bg-primary/10 text-primary border border-primary/20">
            {selectedCount} выбрано ×
          </span>
        )}

        <button className="odoo-btn odoo-btn-secondary flex items-center gap-1">
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
          </svg>
          Действия
        </button>

        {/* View mode toggle */}
        <div className="flex items-center border border-border rounded ml-2">
          <button
            className={`p-1.5 transition-colors ${
              viewMode === "list" ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/50"
            }`}
            onClick={() => setViewMode("list")}
            title="Список"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            className={`p-1.5 transition-colors ${
              viewMode === "kanban" ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/50"
            }`}
            onClick={() => setViewMode("kanban")}
            title="Канбан"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>

        {/* Pagination */}
        <span className="text-[12px] text-muted-foreground ml-2">
          {filteredItems.length > 0
            ? `${startItem}-${endItem} / ${filteredItems.length}`
            : "0"}
        </span>
        <button
          className="p-1 hover:bg-muted rounded text-muted-foreground disabled:opacity-30"
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage <= 1}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          className="p-1 hover:bg-muted rounded text-muted-foreground disabled:opacity-30"
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          disabled={currentPage >= totalPages}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Search bar */}
      <ProductSearchBar
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setCurrentPage(1);
        }}
        searchTags={searchTags}
        onRemoveTag={removeTag}
        groupBy={groupBy}
        onGroupByChange={setGroupBy}
      />

      {/* Content area */}
      <div className="flex flex-1 overflow-hidden">
        <ProductsSidebar activeFilters={activeFilters} onToggleFilter={toggleFilter} />

        <div className="flex-1 overflow-auto">
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
              <p className="text-lg font-medium">Нет результатов</p>
              <p className="text-[13px]">Попробуйте изменить параметры поиска или фильтры</p>
            </div>
          ) : groupedItems ? (
            Object.entries(groupedItems).map(([group, groupItems]) => (
              <div key={group}>
                <div className="flex items-center gap-2 px-4 py-2 bg-muted/70 border-b border-border sticky top-0 z-10">
                  <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-[13px] font-semibold text-foreground">{group}</span>
                  <span className="text-[11px] text-muted-foreground">({groupItems.length})</span>
                </div>
                {viewMode === "list"
                  ? renderListTable(groupItems)
                  : renderKanbanGrid(groupItems)}
              </div>
            ))
          ) : viewMode === "list" ? (
            renderListTable(paginatedItems)
          ) : (
            renderKanbanGrid(filteredItems)
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
