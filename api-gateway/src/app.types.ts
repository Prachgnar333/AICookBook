export interface Order {
  id: string;
  customerId: string;
  items: OrderItem[];
  status: "pending" | "processing" | "completed" | "cancelled";
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface CreateOrderDto {
  customerId: string;
  items: OrderItem[];
  totalAmount: number;
}

export interface UpdateOrderDto {
  status?: string;
  items?: OrderItem[];
  totalAmount?: number;
}
