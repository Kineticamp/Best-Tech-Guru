import { db } from "./db";
import {
  affirmations,
  type Affirmation,
  type InsertAffirmation,
  type CreateAffirmationRequest,
} from "@shared/schema";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  getRandomAffirmation(): Promise<Affirmation | undefined>;
  getAffirmations(): Promise<Affirmation[]>;
  createAffirmation(affirmation: CreateAffirmationRequest): Promise<Affirmation>;
}

export class DatabaseStorage implements IStorage {
  async getRandomAffirmation(): Promise<Affirmation | undefined> {
    // Basic random implementation using SQL random
    const result = await db
      .select()
      .from(affirmations)
      .orderBy(sql`RANDOM()`)
      .limit(1);
    return result[0];
  }

  async getAffirmations(): Promise<Affirmation[]> {
    return await db.select().from(affirmations);
  }

  async createAffirmation(insertAffirmation: InsertAffirmation): Promise<Affirmation> {
    const [affirmation] = await db
      .insert(affirmations)
      .values(insertAffirmation)
      .returning();
    return affirmation;
  }
}

export const storage = new DatabaseStorage();
