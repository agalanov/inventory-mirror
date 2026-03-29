export type Transfer = {
  id: string;
  reference: string;
  contact: string;
  scheduledDate: string;
  sourceDoc: string;
  from: string;
  to: string;
  status: "draft" | "waiting" | "ready" | "done" | "cancelled";
  selected?: boolean;
};

export type Receipt = {
  id: string;
  reference: string;
  contact: string;
  scheduledDate: string;
  sourceDoc: string;
  from: string;
  to: string;
  status: "draft" | "waiting" | "ready" | "done";
  selected?: boolean;
};

export type DeliveryOrder = {
  id: string;
  reference: string;
  contact: string;
  scheduledDate: string;
  sourceDoc: string;
  from: string;
  to: string;
  status: "draft" | "waiting" | "ready" | "done";
  backorder: string;
  selected?: boolean;
};

export type Return = {
  id: string;
  reference: string;
  contact: string;
  scheduledDate: string;
  from: string;
  to: string;
  status: "draft" | "waiting" | "ready" | "done";
  selected?: boolean;
};

export type ScrapOrder = {
  id: string;
  reference: string;
  product: string;
  quantity: number;
  sourceLocation: string;
  scrapLocation: string;
  date: string;
  status: "draft" | "done";
  selected?: boolean;
};

export const transfers: Transfer[] = [
  { id: "1", reference: "WH/INT/00001", contact: "", scheduledDate: "01/15/2025", sourceDoc: "", from: "WH/Stock", to: "WH/Stock/Assembly", status: "ready", selected: false },
  { id: "2", reference: "WH/INT/00002", contact: "", scheduledDate: "01/16/2025", sourceDoc: "MO/00012", from: "WH/Stock", to: "WH/Stock/Assembly", status: "waiting", selected: false },
  { id: "3", reference: "WH/INT/00003", contact: "", scheduledDate: "01/17/2025", sourceDoc: "", from: "WH/Stock/Assembly", to: "WH/Stock", status: "done", selected: false },
  { id: "4", reference: "WH/INT/00004", contact: "", scheduledDate: "01/18/2025", sourceDoc: "MO/00015", from: "WH/Stock", to: "WH/Stock/Flat Pack", status: "draft", selected: false },
  { id: "5", reference: "WH/INT/00005", contact: "", scheduledDate: "01/19/2025", sourceDoc: "", from: "WH/Stock/Flat Pack", to: "WH/Stock", status: "ready", selected: false },
];

export const receipts: Receipt[] = [
  { id: "1", reference: "WH/IN/00001", contact: "Wood Corner", scheduledDate: "01/15/2025", sourceDoc: "PO00012", from: "Partners/Vendors", to: "WH/Input", status: "ready", selected: false },
  { id: "2", reference: "WH/IN/00002", contact: "Ready Mat", scheduledDate: "01/16/2025", sourceDoc: "PO00013", from: "Partners/Vendors", to: "WH/Input", status: "ready", selected: false },
  { id: "3", reference: "WH/IN/00003", contact: "Lumber Inc", scheduledDate: "01/17/2025", sourceDoc: "PO00014", from: "Partners/Vendors", to: "WH/Input", status: "waiting", selected: false },
  { id: "4", reference: "WH/IN/00004", contact: "Azure Interior", scheduledDate: "01/18/2025", sourceDoc: "PO00015", from: "Partners/Vendors", to: "WH/Input", status: "done", selected: false },
  { id: "5", reference: "WH/IN/00005", contact: "Wood Corner", scheduledDate: "01/19/2025", sourceDoc: "PO00016", from: "Partners/Vendors", to: "WH/Input", status: "draft", selected: false },
  { id: "6", reference: "WH/IN/00006", contact: "Office Supplies Co", scheduledDate: "01/20/2025", sourceDoc: "PO00017", from: "Partners/Vendors", to: "WH/Input", status: "ready", selected: false },
];

export const deliveryOrders: DeliveryOrder[] = [
  { id: "1", reference: "WH/OUT/00001", contact: "Deco Addict", scheduledDate: "01/15/2025", sourceDoc: "SO009", from: "WH/Output", to: "Partners/Customers", status: "ready", backorder: "", selected: false },
  { id: "2", reference: "WH/OUT/00002", contact: "Gemini Furniture", scheduledDate: "01/16/2025", sourceDoc: "SO010", from: "WH/Output", to: "Partners/Customers", status: "waiting", backorder: "", selected: false },
  { id: "3", reference: "WH/OUT/00003", contact: "Ready Mat", scheduledDate: "01/17/2025", sourceDoc: "SO011", from: "WH/Output", to: "Partners/Customers", status: "done", backorder: "WH/OUT/00003-01", selected: false },
  { id: "4", reference: "WH/OUT/00004", contact: "Azure Interior", scheduledDate: "01/18/2025", sourceDoc: "SO012", from: "WH/Output", to: "Partners/Customers", status: "ready", backorder: "", selected: false },
  { id: "5", reference: "WH/OUT/00005", contact: "Lumber Inc", scheduledDate: "01/19/2025", sourceDoc: "SO013", from: "WH/Output", to: "Partners/Customers", status: "draft", backorder: "", selected: false },
];

export const returns: Return[] = [
  { id: "1", reference: "Return of WH/OUT/00001", contact: "Deco Addict", scheduledDate: "01/20/2025", from: "Partners/Customers", to: "WH/Stock", status: "draft", selected: false },
  { id: "2", reference: "Return of WH/IN/00002", contact: "Ready Mat", scheduledDate: "01/21/2025", from: "WH/Stock", to: "Partners/Vendors", status: "ready", selected: false },
  { id: "3", reference: "Return of WH/OUT/00003", contact: "Gemini Furniture", scheduledDate: "01/22/2025", from: "Partners/Customers", to: "WH/Stock", status: "done", selected: false },
];

export const scrapOrders: ScrapOrder[] = [
  { id: "1", reference: "SP/00001", product: "[FURN_9001] Flipover", quantity: 2.00, sourceLocation: "WH/Stock", scrapLocation: "Virtual/Scrap", date: "01/15/2025", status: "done", selected: false },
  { id: "2", reference: "SP/00002", product: "[FURN_8888] Office Lamp", quantity: 1.00, sourceLocation: "WH/Stock/Assembly", scrapLocation: "Virtual/Scrap", date: "01/16/2025", status: "done", selected: false },
  { id: "3", reference: "SP/00003", product: "[E-COM09] Large Desk", quantity: 1.00, sourceLocation: "WH/Stock", scrapLocation: "Virtual/Scrap", date: "01/17/2025", status: "draft", selected: false },
  { id: "4", reference: "SP/00004", product: "[FURN_9666] Table", quantity: 3.00, sourceLocation: "WH/Stock/Flat Pack", scrapLocation: "Virtual/Scrap", date: "01/18/2025", status: "draft", selected: false },
];
