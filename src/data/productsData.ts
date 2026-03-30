export type Product = {
  id: string;
  name: string;
  internalRef: string;
  barcode: string;
  tags: string[];
  responsible: string;
  onHand: number;
  forecast: number;
  unitOfMeasure: string;
  cost: number;
  salesPrice: number;
  category: string;
  type: "storable" | "consumable" | "service";
  selected?: boolean;
};

export const products: Product[] = [
  { id: "1", name: "Угловой стол", internalRef: "E-COM06", barcode: "5601234567890", tags: ["Мебель"], responsible: "Администратор", onHand: 8, forecast: 3, unitOfMeasure: "шт", cost: 5500, salesPrice: 8200, category: "Мебель / Столы", type: "storable" },
  { id: "2", name: "Большой стол", internalRef: "E-COM09", barcode: "5601234567891", tags: ["Мебель"], responsible: "Администратор", onHand: 2, forecast: -2, unitOfMeasure: "шт", cost: 7800, salesPrice: 12500, category: "Мебель / Столы", type: "storable" },
  { id: "3", name: "Флипчарт", internalRef: "FURN_9001", barcode: "5601234567892", tags: ["Офис"], responsible: "Администратор", onHand: 10, forecast: -1, unitOfMeasure: "шт", cost: 3200, salesPrice: 5600, category: "Мебель / Офис", type: "storable" },
  { id: "4", name: "Стол", internalRef: "FURN_9666", barcode: "5601234567893", tags: ["Мебель"], responsible: "Марк Демо", onHand: 4, forecast: 1, unitOfMeasure: "шт", cost: 4200, salesPrice: 6800, category: "Мебель / Столы", type: "storable" },
  { id: "5", name: "Офисное кресло", internalRef: "FURN_7777", barcode: "5601234567894", tags: ["Мебель", "Эргономика"], responsible: "Администратор", onHand: 8, forecast: 8, unitOfMeasure: "шт", cost: 9500, salesPrice: 15000, category: "Мебель / Кресла", type: "storable" },
  { id: "6", name: "Офисная лампа", internalRef: "FURN_8888", barcode: "5601234567895", tags: ["Офис"], responsible: "Марк Демо", onHand: 16, forecast: 8, unitOfMeasure: "шт", cost: 1200, salesPrice: 2400, category: "Офис / Освещение", type: "storable" },
  { id: "7", name: "Тумба чёрная", internalRef: "FURN_8900", barcode: "5601234567896", tags: ["Мебель"], responsible: "Администратор", onHand: 24, forecast: 12, unitOfMeasure: "шт", cost: 3800, salesPrice: 6200, category: "Мебель / Тумбы", type: "storable" },
  { id: "8", name: "Кабель USB-C", internalRef: "ACC_001", barcode: "5601234567897", tags: ["Аксессуары"], responsible: "Марк Демо", onHand: 150, forecast: 120, unitOfMeasure: "шт", cost: 250, salesPrice: 600, category: "Аксессуары", type: "consumable" },
  { id: "9", name: "Услуга сборки", internalRef: "SRV_001", barcode: "", tags: ["Услуги"], responsible: "Администратор", onHand: 0, forecast: 0, unitOfMeasure: "час", cost: 800, salesPrice: 1500, category: "Услуги", type: "service" },
  { id: "10", name: "Подставка для монитора", internalRef: "FURN_1010", barcode: "5601234567898", tags: ["Офис", "Эргономика"], responsible: "Администратор", onHand: 5, forecast: 5, unitOfMeasure: "шт", cost: 2800, salesPrice: 4500, category: "Мебель / Офис", type: "storable" },
];

export type ProductVariant = {
  id: string;
  product: string;
  internalRef: string;
  attribute: string;
  value: string;
  cost: number;
  onHand: number;
  selected?: boolean;
};

export const productVariants: ProductVariant[] = [
  { id: "1", product: "Офисное кресло", internalRef: "FURN_7777-BLK", attribute: "Цвет", value: "Чёрный", cost: 9500, onHand: 4 },
  { id: "2", product: "Офисное кресло", internalRef: "FURN_7777-WHT", attribute: "Цвет", value: "Белый", cost: 9800, onHand: 2 },
  { id: "3", product: "Офисное кресло", internalRef: "FURN_7777-GRY", attribute: "Цвет", value: "Серый", cost: 9500, onHand: 2 },
  { id: "4", product: "Большой стол", internalRef: "E-COM09-OAK", attribute: "Материал", value: "Дуб", cost: 8500, onHand: 1 },
  { id: "5", product: "Большой стол", internalRef: "E-COM09-WAL", attribute: "Материал", value: "Орех", cost: 9200, onHand: 1 },
  { id: "6", product: "Тумба чёрная", internalRef: "FURN_8900-S", attribute: "Размер", value: "Малый", cost: 3200, onHand: 12 },
  { id: "7", product: "Тумба чёрная", internalRef: "FURN_8900-L", attribute: "Размер", value: "Большой", cost: 4400, onHand: 12 },
  { id: "8", product: "Кабель USB-C", internalRef: "ACC_001-1M", attribute: "Длина", value: "1 м", cost: 250, onHand: 100 },
  { id: "9", product: "Кабель USB-C", internalRef: "ACC_001-2M", attribute: "Длина", value: "2 м", cost: 380, onHand: 50 },
];

export type LotSerial = {
  id: string;
  name: string;
  product: string;
  internalRef: string;
  creationDate: string;
  expirationDate: string;
  onHand: number;
  location: string;
  selected?: boolean;
};

export const lotsSerials: LotSerial[] = [
  { id: "1", name: "LOT-2024-001", product: "Офисное кресло", internalRef: "FURN_7777-BLK", creationDate: "01/15/2024", expirationDate: "", onHand: 4, location: "Склад/Запас" },
  { id: "2", name: "LOT-2024-002", product: "Большой стол", internalRef: "E-COM09-OAK", creationDate: "02/01/2024", expirationDate: "", onHand: 1, location: "Склад/Запас" },
  { id: "3", name: "SN-2024-0001", product: "Флипчарт", internalRef: "FURN_9001", creationDate: "01/20/2024", expirationDate: "", onHand: 1, location: "Склад/Запас" },
  { id: "4", name: "SN-2024-0002", product: "Флипчарт", internalRef: "FURN_9001", creationDate: "01/20/2024", expirationDate: "", onHand: 1, location: "Склад/Запас" },
  { id: "5", name: "LOT-2024-003", product: "Кабель USB-C", internalRef: "ACC_001-1M", creationDate: "03/10/2024", expirationDate: "03/10/2026", onHand: 100, location: "Склад/Запас" },
  { id: "6", name: "LOT-2024-004", product: "Офисная лампа", internalRef: "FURN_8888", creationDate: "02/15/2024", expirationDate: "", onHand: 16, location: "Склад/Запас/Сбор..." },
  { id: "7", name: "SN-2024-0003", product: "Подставка для монитора", internalRef: "FURN_1010", creationDate: "04/01/2024", expirationDate: "", onHand: 1, location: "Склад/Запас" },
  { id: "8", name: "LOT-2024-005", product: "Тумба чёрная", internalRef: "FURN_8900-S", creationDate: "01/05/2024", expirationDate: "", onHand: 12, location: "Склад/Запас/Сбор..." },
];
