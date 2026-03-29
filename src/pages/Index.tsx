import OdooNavbar from "@/components/OdooNavbar";
import InventorySidebar from "@/components/InventorySidebar";
import InventoryTable from "@/components/InventoryTable";

const Index = () => {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <OdooNavbar />
      <div className="flex flex-1 overflow-hidden">
        <InventorySidebar />
        <InventoryTable />
      </div>
    </div>
  );
};

export default Index;
