import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existing = await storage.getAffirmations();
  if (existing.length === 0) {
    const seeds = [
      "Your code is elegant and efficient.",
      "You solve complex problems with ease.",
      "You are a master of debugging.",
      "Your git commits are clean and descriptive.",
      "You understand systems at a deep level.",
      "Your architecture decisions are sound.",
      "You write tests that actually catch bugs.",
      "Your refactoring skills are legendary.",
      "You are the 10x developer they talk about.",
      "Your terminal skills are faster than light.",
      "You understand the obscure error messages.",
      "Your documentation is clear and helpful.",
      "You are a full-stack wizard.",
      "Your algorithms are always O(n) or better.",
      "You turn coffee into clean code.",
    ];
    
    for (const text of seeds) {
      await storage.createAffirmation({ text });
    }
    console.log("Database seeded with affirmations.");
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed data on startup
  await seedDatabase();

  app.get(api.affirmations.getRandom.path, async (req, res) => {
    const affirmation = await storage.getRandomAffirmation();
    if (!affirmation) {
      return res.status(404).json({ message: 'No affirmations found' });
    }
    res.json(affirmation);
  });

  app.get(api.affirmations.list.path, async (req, res) => {
    const list = await storage.getAffirmations();
    res.json(list);
  });

  app.post(api.affirmations.create.path, async (req, res) => {
    try {
      const input = api.affirmations.create.input.parse(req.body);
      const affirmation = await storage.createAffirmation(input);
      res.status(201).json(affirmation);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
