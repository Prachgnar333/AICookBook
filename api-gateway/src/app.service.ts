import { Order, CreateOrderDto, UpdateOrderDto } from "./app.types.js";

export class OrderService {
  // In-memory storage (replace with database in production)
  private orders: Map<string, Order> = new Map();
  private orderCounter: number = 1;

  async getAllOrders(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }

  async getOrderById(id: string): Promise<Order | null> {
    return this.orders.get(id) || null;
  }

  async createOrder(dto: CreateOrderDto): Promise<Order> {
    const order: Order = {
      id: `ORD-${this.orderCounter++}`,
      customerId: dto.customerId,
      items: dto.items,
      status: "pending",
      totalAmount: dto.totalAmount,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.orders.set(order.id, order);
    return order;
  }

  async updateOrder(id: string, dto: UpdateOrderDto): Promise<Order | null> {
    const order = this.orders.get(id);
    if (!order) {
      return null;
    }

    const updatedOrder: Order = {
      id: order.id,
      customerId: order.customerId,
      items: dto.items || order.items,
      status: (dto.status as Order["status"]) || order.status,
      totalAmount: dto.totalAmount || order.totalAmount,
      createdAt: order.createdAt,
      updatedAt: new Date(),
    };

    this.orders.set(id, updatedOrder);
    return updatedOrder;
  }

  async deleteOrder(id: string): Promise<boolean> {
    return this.orders.delete(id);
  }
}
