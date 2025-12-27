import { Express, Router } from "express";
import { orderController } from "./app.controllers.js";
import { authController } from "./auth.controller.js";
import { chatController } from "./chat.controller.js";

export class AppModule {
  static registerRoutes(app: Express): void {
    const router = Router();

    // Health check
    router.get("/health", (req, res) => {
      res.json({ status: "API Gateway is running" });
    });

    // Auth routes
    router.post("/auth/signup", (req, res) => authController.signup(req, res));
    router.post("/auth/login", (req, res) => authController.login(req, res));

    // Chat routes
    router.post("/chat", (req, res) => chatController.chat(req, res));

    // Order routes
    router.get("/orders", (req, res) => orderController.getOrders(req, res));
    router.post("/orders", (req, res) => orderController.createOrder(req, res));
    router.get("/orders/:id", (req, res) =>
      orderController.getOrderById(req, res)
    );
    router.put("/orders/:id", (req, res) =>
      orderController.updateOrder(req, res)
    );
    router.delete("/orders/:id", (req, res) =>
      orderController.deleteOrder(req, res)
    );

    app.use("/api", router);
  }
}
