import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import TransfersPage from "./pages/Transfers.tsx";
import ReceiptsPage from "./pages/Receipts.tsx";
import DeliveryOrdersPage from "./pages/DeliveryOrders.tsx";
import ReturnsPage from "./pages/Returns.tsx";
import ScrapPage from "./pages/Scrap.tsx";
import ProductsPage from "./pages/Products.tsx";
import ProductVariantsPage from "./pages/ProductVariants.tsx";
import LotsSerialsPage from "./pages/LotsSerials.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/operations/transfers" element={<OperationsLayout><TransfersPage /></OperationsLayout>} />
          <Route path="/operations/receipts" element={<OperationsLayout><ReceiptsPage /></OperationsLayout>} />
          <Route path="/operations/delivery-orders" element={<OperationsLayout><DeliveryOrdersPage /></OperationsLayout>} />
          <Route path="/operations/returns" element={<OperationsLayout><ReturnsPage /></OperationsLayout>} />
          <Route path="/operations/scrap" element={<OperationsLayout><ScrapPage /></OperationsLayout>} />
          <Route path="/products" element={<OperationsLayout><ProductsPage /></OperationsLayout>} />
          <Route path="/products/variants" element={<OperationsLayout><ProductVariantsPage /></OperationsLayout>} />
          <Route path="/products/lots" element={<OperationsLayout><LotsSerialsPage /></OperationsLayout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

// Shared layout for operations pages
import OdooNavbar from "@/components/OdooNavbar";
import { ReactNode } from "react";

const OperationsLayout = ({ children }: { children: ReactNode }) => (
  <div className="h-screen flex flex-col overflow-hidden">
    <OdooNavbar />
    <div className="flex flex-1 overflow-hidden">
      {children}
    </div>
  </div>
);

export default App;
