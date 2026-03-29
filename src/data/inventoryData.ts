export type InventoryItem = {
  id: string;
  product: string;
  location: string;
  onHand: number;
  forecast: number;
  route: string;
  min: number;
  max: number;
  toOrder: number;
  selected?: boolean;
};

export const inventoryItems: InventoryItem[] = [
  { id: "1", product: "[E-COM06] Corner Desk ...", location: "WH/Stock", onHand: 4.00, forecast: -1.00, route: "", min: 0.00, max: 0.00, toOrder: 1.00, selected: false },
  { id: "2", product: "[E-COM09] Large Desk", location: "WH/Stock", onHand: 1.00, forecast: -4.00, route: "", min: 0.00, max: 0.00, toOrder: 4.00, selected: true },
  { id: "3", product: "[FURN_9001] Flipover", location: "WH/Stock", onHand: 5.00, forecast: -6.00, route: "", min: 0.00, max: 0.00, toOrder: 6.00, selected: true },
  { id: "4", product: "[FURN_9666] Table", location: "WH/Stock", onHand: 2.00, forecast: -1.00, route: "", min: 0.00, max: 0.00, toOrder: 1.00, selected: false },
  { id: "5", product: "[FURN_7777] Office Chair", location: "WH/Stock", onHand: 4.00, forecast: 4.00, route: "Buy", min: 5.00, max: 10.00, toOrder: 6.00, selected: false },
  { id: "6", product: "[FURN_8888] Office Lamp", location: "WH/Stock/Asse...", onHand: 8.00, forecast: 0, route: "", min: 10.00, max: 10.00, toOrder: 2.00, selected: true },
  { id: "7", product: "[FURN_8900] Drawer Black", location: "WH/Stock/Asse...", onHand: 12.00, forecast: 0, route: "Manufacture", min: 0.00, max: 0.00, toOrder: 0, selected: false },
  { id: "8", product: "[FURN_9001] Flipover", location: "WH/Stock/Asse...", onHand: 5.00, forecast: 0, route: "", min: 0.00, max: 0.00, toOrder: 0, selected: false },
  { id: "9", product: "[E-COM06] Corner Desk ...", location: "WH/Stock/Flat P...", onHand: 4.00, forecast: 4.00, route: "Manufacture", min: 0.00, max: 0.00, toOrder: 0, selected: false },
  { id: "10", product: "[E-COM09] Large Desk", location: "WH/Stock/Flat P...", onHand: 1.00, forecast: 1.00, route: "", min: 2.00, max: 2.00, toOrder: 1.00, selected: false },
  { id: "11", product: "[FURN_9666] Table", location: "WH/Stock/Flat P...", onHand: 2.00, forecast: 0, route: "Manufacture", min: 5.00, max: 10.00, toOrder: 8.00, selected: false },
];

export type LocationNode = {
  name: string;
  count: number;
  children?: LocationNode[];
  active?: boolean;
};

export const locationTree: LocationNode[] = [
  {
    name: "All",
    count: 0,
    active: false,
  },
  {
    name: "Physical Locations",
    count: 11,
    children: [
      {
        name: "WH",
        count: 11,
        children: [
          { name: "WH/Stock", count: 11, active: true },
          { name: "WH/Stock/Asse...", count: 4 },
          { name: "WH/Stock/Flat P...", count: 3 },
        ],
      },
    ],
  },
];

export type TriggerFilter = {
  name: string;
  count?: number;
  active?: boolean;
};

export const triggerFilters: TriggerFilter[] = [
  { name: "All", active: false },
  { name: "Auto", count: 3 },
  { name: "Manual", count: 8 },
];
