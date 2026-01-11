import { snippets, type Snippet, type InsertSnippet } from "@shared/schema";

export interface IStorage {
  createSnippet(snippet: InsertSnippet): Promise<Snippet>;
  getSnippet(id: number): Promise<Snippet | undefined>;
}

export class MemStorage implements IStorage {
  private snippets: Map<number, Snippet>;
  private currentId: number;

  constructor() {
    this.snippets = new Map();
    this.currentId = 1;
  }

  async createSnippet(insertSnippet: InsertSnippet): Promise<Snippet> {
    const id = this.currentId++;
    const snippet: Snippet = { 
      ...insertSnippet, 
      id, 
      pythonCode: insertSnippet.pythonCode ?? null,
      output: insertSnippet.output ?? null,
      createdAt: new Date() 
    };
    this.snippets.set(id, snippet);
    return snippet;
  }

  async getSnippet(id: number): Promise<Snippet | undefined> {
    return this.snippets.get(id);
  }
}

export const storage = new MemStorage();
