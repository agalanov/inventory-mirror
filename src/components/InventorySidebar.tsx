import { ChevronRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { locationTree, triggerFilters } from "@/data/inventoryData";
import type { LocationNode } from "@/data/inventoryData";

const LocationItem = ({ node, depth = 0 }: { node: LocationNode; depth?: number }) => {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div>
      <button
        className={`w-full flex items-center gap-1 py-1 px-2 text-[12px] rounded transition-colors hover:bg-muted ${
          node.active ? "bg-primary/10 text-primary font-semibold" : "text-foreground"
        }`}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={() => hasChildren && setExpanded(!expanded)}
      >
        {hasChildren ? (
          expanded ? <ChevronDown className="w-3 h-3 shrink-0" /> : <ChevronRight className="w-3 h-3 shrink-0" />
        ) : (
          <span className="w-3 shrink-0" />
        )}
        <span className="truncate flex-1 text-left">{node.name}</span>
        {node.count > 0 && (
          <span className="text-muted-foreground text-[11px]">{node.count}</span>
        )}
      </button>
      {expanded && hasChildren && node.children!.map((child, i) => (
        <LocationItem key={i} node={child} depth={depth + 1} />
      ))}
    </div>
  );
};

const InventorySidebar = () => {
  return (
    <div className="w-[220px] border-r border-border bg-card flex-shrink-0 overflow-y-auto">
      {/* Locations section */}
      <div className="p-3">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-odoo-purple mb-2 flex items-center gap-1">
          <span className="w-2 h-2 rounded-sm bg-odoo-purple" />
          Locations
        </h3>
        {locationTree.map((node, i) => (
          <LocationItem key={i} node={node} />
        ))}
      </div>

      {/* Trigger section */}
      <div className="p-3 border-t border-border">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-odoo-purple mb-2 flex items-center gap-1">
          <span className="w-2 h-2 rounded-sm bg-odoo-purple" />
          Trigger
        </h3>
        {triggerFilters.map((filter, i) => (
          <button
            key={i}
            className={`w-full flex items-center justify-between py-1 px-2 text-[12px] rounded transition-colors hover:bg-muted ${
              filter.active ? "bg-primary/10 text-primary font-semibold" : "text-foreground"
            }`}
          >
            <span>{filter.name}</span>
            {filter.count !== undefined && (
              <span className="text-muted-foreground text-[11px]">{filter.count}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default InventorySidebar;
