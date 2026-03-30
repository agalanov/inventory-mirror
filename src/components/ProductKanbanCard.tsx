import { Package } from "lucide-react";
import { Product } from "@/data/productsData";

const typeLabels: Record<string, string> = {
  storable: "Складируемый",
  consumable: "Расходный",
  service: "Услуга",
};

type Props = {
  product: Product;
  onClick?: () => void;
};

const ProductKanbanCard = ({ product, onClick }: Props) => {
  return (
    <div
      className="bg-card border border-border rounded-md p-3 cursor-pointer hover:shadow-md transition-shadow flex flex-col gap-2"
      onClick={onClick}
    >
      {/* Image placeholder */}
      <div className="w-full h-28 bg-muted rounded flex items-center justify-center">
        <Package className="w-10 h-10 text-muted-foreground/40" />
      </div>

      {/* Product info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-1">
          <span className="text-[11px] text-primary font-medium">[{product.internalRef}]</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground whitespace-nowrap">
            {typeLabels[product.type]}
          </span>
        </div>
        <h4 className="text-[13px] font-medium text-foreground mt-0.5 truncate">{product.name}</h4>
        <p className="text-[11px] text-muted-foreground truncate">{product.category}</p>
      </div>

      {/* Price & stock */}
      <div className="flex items-center justify-between text-[12px] border-t border-border pt-2 mt-auto">
        <span className="font-medium text-foreground">
          {product.salesPrice.toLocaleString("ru-RU")} ₽
        </span>
        {product.type !== "service" ? (
          <span
            className={`font-medium ${
              product.onHand <= 0 ? "text-destructive" : "text-foreground"
            }`}
          >
            {product.onHand} {product.unitOfMeasure}
          </span>
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </div>

      {/* Tags */}
      {product.tags.length > 0 && (
        <div className="flex gap-1 flex-wrap">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="px-1.5 py-0.5 bg-muted rounded text-[10px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductKanbanCard;
