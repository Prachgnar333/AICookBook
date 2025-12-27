import { Request, Response } from "express";

interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

// In-memory user storage (replace with database in production)
const users: Map<string, User> = new Map();

export class AuthController {
  async signup(req: Request, res: Response): Promise<void> {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        res
          .status(400)
          .json({ success: false, error: "Missing required fields" });
        return;
      }

      if (users.has(email)) {
        res.status(409).json({ success: false, error: "User already exists" });
        return;
      }

      const user: User = {
        id: `user-${Date.now()}`,
        name,
        email,
        password: password, // In production, hash the password
      };

      users.set(email, user);
      res.status(201).json({
        success: true,
        data: { id: user.id, name: user.name, email: user.email },
      });
    } catch (error) {
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({ success: false, error: "Missing credentials" });
        return;
      }

      const user = users.get(email);

      if (!user || user.password !== password) {
        res.status(401).json({ success: false, error: "Invalid credentials" });
        return;
      }

      res.json({
        success: true,
        data: { id: user.id, name: user.name, email: user.email },
      });
    } catch (error) {
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  }
}

export const authController = new AuthController();
