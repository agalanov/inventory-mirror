import { Search, X, ChevronDown, SlidersHorizontal, Star } from "lucide-react";
import { useState, useRef, useEffect } from "react";

type SearchTag = {
  id: string;
  label: string;
  color?: string;
};

type Props = {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchTags: SearchTag[];
  onRemoveTag: (id: string) => void;
  groupBy: string;
  onGroupByChange: (g: string) => void;
};

const filterOptions = [
  { label: "Тип: Складируемый", value: "filter_storable" },
  { label: "Тип: Расходный", value: "filter_consumable" },
  { label: "Тип: Услуга", value: "filter_service" },
  { label: "В наличии", value: "filter_in_stock" },
  { label: "Нет в наличии", value: "filter_out_of_stock" },
  { label: "Можно продавать", value: "filter_can_sell" },
  { label: "Можно купить", value: "filter_can_purchase" },
];

const groupByOptions = [
  { label: "Без группировки", value: "" },
  { label: "Тип товара", value: "type" },
  { label: "Категория", value: "category" },
  { label: "Ответственный", value: "responsible" },
];

const ProductSearchBar = ({
  searchQuery,
  onSearchChange,
  searchTags,
  onRemoveTag,
  groupBy,
  onGroupByChange,
}: Props) => {
  const [showFilters, setShowFilters] = useState(false);
  const [showGroupBy, setShowGroupBy] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node))
        setShowFilters(false);
      if (groupRef.current && !groupRef.current.contains(e.target as Node))
        setShowGroupBy(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-card">
      {/* Search input with tags */}
      <div className="flex items-center flex-1 gap-1.5 min-w-0 border border-border rounded bg-background px-2 py-1">
        <Search className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
        {searchTags.map((tag) => (
          <span
            key={tag.id}
            className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-medium bg-primary/10 text-primary border border-primary/20 whitespace-nowrap"
          >
            {tag.label}
            <button
              onClick={() => onRemoveTag(tag.id)}
              className="hover:text-destructive"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Поиск..."
          className="flex-1 min-w-[80px] bg-transparent outline-none text-[13px] text-foreground placeholder:text-muted-foreground"
        />
      </div>

      {/* Filters dropdown */}
      <div className="relative" ref={filterRef}>
        <button
          className="odoo-btn odoo-btn-secondary flex items-center gap-1"
          onClick={() => {
            setShowFilters(!showFilters);
            setShowGroupBy(false);
          }}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Фильтры
          <ChevronDown className="w-3 h-3" />
        </button>
        {showFilters && (
          <div className="absolute top-full right-0 mt-1 bg-card border border-border rounded shadow-lg min-w-[180px] py-1 z-50">
            {filterOptions.map((opt) => (
              <button
                key={opt.value}
                className="block w-full text-left px-3 py-1.5 text-[13px] text-foreground hover:bg-muted transition-colors"
                onClick={() => {
                  onRemoveTag(opt.value);
                  setShowFilters(false);
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Group By dropdown */}
      <div className="relative" ref={groupRef}>
        <button
          className="odoo-btn odoo-btn-secondary flex items-center gap-1"
          onClick={() => {
            setShowGroupBy(!showGroupBy);
            setShowFilters(false);
          }}
        >
          Группировка
          <ChevronDown className="w-3 h-3" />
        </button>
        {showGroupBy && (
          <div className="absolute top-full right-0 mt-1 bg-card border border-border rounded shadow-lg min-w-[180px] py-1 z-50">
            {groupByOptions.map((opt) => (
              <button
                key={opt.value}
                className={`block w-full text-left px-3 py-1.5 text-[13px] transition-colors ${
                  groupBy === opt.value
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-foreground hover:bg-muted"
                }`}
                onClick={() => {
                  onGroupByChange(opt.value);
                  setShowGroupBy(false);
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Favorites */}
      <button className="odoo-btn odoo-btn-secondary flex items-center gap-1">
        <Star className="w-3.5 h-3.5" />
        Избранное
      </button>
    </div>
  );
};

export default ProductSearchBar;
