import { Home, MessageSquare, Bell, Settings, Search, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

const topMenuItems = [
  { label: "Склад", path: "/" },
  { label: "Обзор", path: "/overview" },
  {
    label: "Операции",
    children: [
      { label: "Перемещения", path: "/operations/transfers" },
      { label: "Поступления", path: "/operations/receipts" },
      { label: "Заказы на доставку", path: "/operations/delivery-orders" },
      { label: "Возвраты", path: "/operations/returns" },
      { label: "Списание", path: "/operations/scrap" },
      { label: "Пополнение", path: "/" },
    ],
  },
  {
    label: "Товары",
    children: [
      { label: "Товары", path: "/products" },
      { label: "Варианты товаров", path: "/products/variants" },
      { label: "Партии / Серийные номера", path: "/products/lots" },
    ],
  },
  { label: "Отчёты", path: "/reporting" },
  { label: "Настройки", path: "/configuration" },
];

const OdooNavbar = () => {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isOperationsActive = location.pathname.startsWith("/operations");
  const isProductsActive = location.pathname.startsWith("/products");

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="h-[46px] bg-odoo-nav flex items-center px-3 gap-1 text-odoo-nav-foreground text-[13px]">
      <button className="p-1.5 hover:bg-white/10 rounded">
        <Home className="w-4 h-4" />
      </button>

      <div className="flex items-center gap-0.5 ml-1" ref={dropdownRef}>
        {topMenuItems.map((item) => {
          if ("children" in item && item.children) {
            return (
              <div key={item.label} className="relative">
                <button
                  className={`px-2.5 py-1.5 rounded text-[13px] transition-colors flex items-center gap-1 ${
                    (item.label === "Операции" && isOperationsActive) || (item.label === "Товары" && isProductsActive) || openDropdown === item.label
                      ? "bg-white/15 font-medium"
                      : "hover:bg-white/10 text-white/80"
                  }`}
                  onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded shadow-lg min-w-[200px] py-1 z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.path}
                        className={`block px-3 py-1.5 text-[13px] transition-colors ${
                          location.pathname === child.path
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-foreground hover:bg-muted"
                        }`}
                        onClick={() => setOpenDropdown(null)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          const isActive =
            item.path === "/" ? location.pathname === "/" && !isOperationsActive : location.pathname === item.path;

          return (
            <Link
              key={item.label}
              to={item.path}
              className={`px-2.5 py-1.5 rounded text-[13px] transition-colors ${
                isActive ? "bg-white/15 font-medium" : "hover:bg-white/10 text-white/80"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="flex-1" />

      <div className="flex items-center gap-0.5">
        <button className="p-1.5 hover:bg-white/10 rounded relative">
          <MessageSquare className="w-4 h-4" />
          <span className="absolute -top-0.5 -right-0.5 bg-odoo-warning text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
            2
          </span>
        </button>
        <button className="p-1.5 hover:bg-white/10 rounded relative">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-0.5 -right-0.5 bg-odoo-success text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
            5
          </span>
        </button>
        <button className="p-1.5 hover:bg-white/10 rounded">
          <Search className="w-4 h-4" />
        </button>
        <button className="p-1.5 hover:bg-white/10 rounded">
          <Settings className="w-4 h-4" />
        </button>
        <button className="ml-1 w-7 h-7 rounded-full bg-odoo-purple text-[11px] font-bold flex items-center justify-center">
          A
        </button>
      </div>
    </nav>
  );
};

export default OdooNavbar;
