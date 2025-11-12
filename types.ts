
export enum ProductType {
  Earrings = "Серьги",
  Ring = "Кольцо",
  Chain = "Цепочка",
  Pendant = "Кулон",
  Bracelet = "Браслет",
  Box = "Коробка",
  Delivery = "Доставка",
}

export enum PaymentMethod {
  Cash = "Нал",
  Card = "Безнал",
}

export interface Sale {
  id: string;
  product: ProductType;
  price: number;
  paymentMethod: PaymentMethod;
}

export interface Shift {
  salesperson: string;
  date: string;
  sales: Sale[];
}
