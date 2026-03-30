import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import { productFilterGroups } from "@/data/productsData";

type Props = {
  activeFilters: string[];
  onToggleFilter: (value: string) => void;
};

const ProductsSidebar = ({ activeFilters, onToggleFilter }: Props) => {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggle = (title: string) =>
    setCollapsed((prev) => ({ ...prev, [title]: !prev[title] }));

  return (
    <div className="w-[220px] border-r border-border bg-card flex-shrink-0 overflow-y-auto">
      {productFilterGroups.map((group) => (
        <div key={group.title} className="p-3 border-b border-border last:border-b-0">
          <button
            className="w-full flex items-center gap-1 mb-1.5"
            onClick={() => toggle(group.title)}
          >
            {collapsed[group.title] ? (
              <ChevronRight className="w-3 h-3 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-3 h-3 text-muted-foreground" />
            )}
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-accent">
              {group.title}
            </h3>
          </button>
          {!collapsed[group.title] &&
            group.filters.map((filter) => {
              const isActive = activeFilters.includes(filter.value);
              return (
                <button
                  key={filter.value}
                  className={`w-full flex items-center justify-between py-1 px-2 text-[12px] rounded transition-colors hover:bg-muted ${
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-foreground"
                  }`}
                  onClick={() => onToggleFilter(filter.value)}
                >
                  <span>{filter.label}</span>
                  {filter.count !== undefined && (
                    <span className="text-muted-foreground text-[11px]">
                      {filter.count}
                    </span>
                  )}
                </button>
              );
            })}
        </div>
      ))}
    </div>
  );
};

export default ProductsSidebar;
