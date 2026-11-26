import Dexie, { type Table } from "dexie";

export interface Transaction {
  id: string; type: "income" | "expense"; amount: number; category: string;
  description: string; date: string; createdAt: string; updatedAt: string;
  syncStatus: "pending" | "synced";
}
export interface Goal { id: string; name: string; target: number; saved: number; }
export interface Preference { id: string; language: "bn"|"en"|"bl"; initialBalance: number; monthlyBudget: number; }

class StudentHisabDB extends Dexie {
  transactions!: Table<Transaction,string>;
  goals!: Table<Goal,string>;
  preferences!: Table<Preference,string>;
  constructor() {
    super("student-hisab-db");
    this.version(1).stores({
      transactions: "id, type, date, category, updatedAt, syncStatus",
      goals: "id, name",
      preferences: "id"
    });
  }
}
export const db = new StudentHisabDB();