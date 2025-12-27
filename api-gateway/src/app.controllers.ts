import { Request, Response } from "express";
import { OrderService } from "./app.service.js";

const orderService = new OrderService();

export class OrderController {
  async getOrders(req: Request, res: Response): Promise<void> {
    try {
      const orders = await orderService.getAllOrders();
      res.json({ success: true, data: orders });
    } catch (error) {
      res.status(500).json({ success: false, error: "Failed to fetch orders" });
    }
  }

  async createOrder(req: Request, res: Response): Promise<void> {
    try {
      const order = await orderService.createOrder(req.body);
      res.status(201).json({ success: true, data: order });
    } catch (error) {
      res.status(400).json({ success: false, error: "Failed to create order" });
    }
  }

  async getOrderById(req: Request, res: Response): Promise<void> {
    try {
      const order = await orderService.getOrderById(req.params.id);
      if (!order) {
        res.status(404).json({ success: false, error: "Order not found" });
        return;
      }
      res.json({ success: true, data: order });
    } catch (error) {
      res.status(500).json({ success: false, error: "Failed to fetch order" });
    }
  }

  async updateOrder(req: Request, res: Response): Promise<void> {
    try {
      const order = await orderService.updateOrder(req.params.id, req.body);
      if (!order) {
        res.status(404).json({ success: false, error: "Order not found" });
        return;
      }
      res.json({ success: true, data: order });
    } catch (error) {
      res.status(400).json({ success: false, error: "Failed to update order" });
    }
  }

  async deleteOrder(req: Request, res: Response): Promise<void> {
    try {
      const success = await orderService.deleteOrder(req.params.id);
      if (!success) {
        res.status(404).json({ success: false, error: "Order not found" });
        return;
      }
      res.json({ success: true, message: "Order deleted" });
    } catch (error) {
      res.status(500).json({ success: false, error: "Failed to delete order" });
    }
  }
}

export const orderController = new OrderController();
