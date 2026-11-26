import type { Transaction } from "./db";
export function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
export async function copyBackup() {
  const { db } = await import("./db");
  return { schemaVersion: 1, exportedAt: new Date().toISOString(), transactions: await db.transactions.toArray(), goals: await db.goals.toArray(), preferences: await db.preferences.toArray() };
}
export function exportCsv(items: Transaction[]) {
  const rows = [["Date","Type","Amount_BDT","Category","Description"], ...items.map(x=>[x.date,x.type,String(x.amount),x.category,x.description])];
  const csv = rows.map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(",")).join("\r\n");
  const blob = new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="student-hisab-transactions.csv";a.click();URL.revokeObjectURL(a.href);
}