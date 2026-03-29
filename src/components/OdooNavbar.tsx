import { Home, MessageSquare, Bell, Settings, Grid3X3, Search } from "lucide-react";

const menuItems = ["Inventory", "Overview", "Operations", "Products", "Reporting", "Configuration"];

const OdooNavbar = () => {
  return (
    <nav className="h-[46px] bg-odoo-nav flex items-center px-3 gap-1 text-odoo-nav-foreground text-[13px]">
      {/* Home button */}
      <button className="p-1.5 hover:bg-white/10 rounded">
        <Home className="w-4 h-4" />
      </button>

      {/* Menu items */}
      <div className="flex items-center gap-0.5 ml-1">
        {menuItems.map((item, i) => (
          <button
            key={item}
            className={`px-2.5 py-1.5 rounded text-[13px] transition-colors ${
              i === 0
                ? "bg-white/15 font-medium"
                : "hover:bg-white/10 text-white/80"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="flex-1" />

      {/* Right side icons */}
      <div className="flex items-center gap-0.5">
        <button className="p-1.5 hover:bg-white/10 rounded relative">
          <MessageSquare className="w-4 h-4" />
          <span className="absolute -top-0.5 -right-0.5 bg-odoo-warning text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">2</span>
        </button>
        <button className="p-1.5 hover:bg-white/10 rounded relative">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-0.5 -right-0.5 bg-odoo-success text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">5</span>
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
