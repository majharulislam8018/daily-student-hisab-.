 "use client";

import { useEffect, useMemo, useState } from "react";
import {
  Wallet, TrendingUp, TrendingDown, PiggyBank, Plus, Search, Download,
  Upload, Settings, LayoutDashboard, Receipt, ChartNoAxesCombined, Trash2,
  Pencil, Wifi, WifiOff, Menu, X, ArrowDownCircle, ArrowUpCircle
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { db, type Transaction, type Goal } from "@/lib/db";
import { copyBackup, exportCsv, todayKey } from "@/lib/export";
import { dictionaries, type Language } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";
import AuthScreen from "./auth-screen";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "@/lib/firebase";
type Tab = "dashboard" | "transactions" | "savings" | "reports" | "settings";
const expenseCategories = ["খাবার", "যাতায়াত", "পড়াশোনা", "বই ও খাতা", "মোবাইল রিচার্জ", "ইন্টারনেট", "মেস ভাড়া", "ব্যক্তিগত খরচ", "চিকিৎসা", "কেনাকাটা", "বিনোদন", "অন্যান্য"];
const incomeCategories = ["মাসিক পকেট মানি", "পরিবারের সহায়তা", "টিউশন আয়", "বৃত্তি", "পার্ট-টাইম আয়", "অন্যান্য আয়"];

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [guestMode, setGuestMode] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [tab, setTab] = useState<Tab>("dashboard");
  const [language, setLanguage] = useState<Language>("bn");
  const [online, setOnline] = useState(true);
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [kind, setKind] = useState<"expense" | "income">("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(expenseCategories[0]);
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(todayKey());
  const [initialBalance, setInitialBalance] = useState(0);
  const [monthlyBudget, setMonthlyBudget] = useState(5000);
  const [goalName, setGoalName] = useState("");
  const [goalTarget, setGoalTarget] = useState("");
  const [notice, setNotice] = useState("");
  const t = dictionaries[language];

  async function refresh() {
    setTransactions(await db.transactions.orderBy("date").reverse().toArray());
    setGoals(await db.goals.toArray());
    const prefs = await db.preferences.toArray();
    const p = prefs[0];
    if (p) { setLanguage(p.language); setInitialBalance(p.initialBalance); setMonthlyBudget(p.monthlyBudget); }
  }
useEffect(() => {
  refresh();

  const update = () => setOnline(navigator.onLine);
  update();

  window.addEventListener("online", update);
  window.addEventListener("offline", update);

  return () => {
    window.removeEventListener("online", update);
    window.removeEventListener("offline", update);
  };
}, []);

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
    setAuthLoading(false);

    if (currentUser) {
      setGuestMode(false);
    } else {
      setGuestMode(localStorage.getItem("student-hisab-guest") === "true");
    }
  });

  return () => unsubscribe();
}, []);


  const now = new Date();
  const monthPrefix = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}`;
  const monthTx = transactions.filter(x => x.date.startsWith(monthPrefix));
  const income = monthTx.filter(x => x.type === "income").reduce((s,x)=>s+x.amount,0);
  const expenses = monthTx.filter(x => x.type === "expense").reduce((s,x)=>s+x.amount,0);
  const todayExpense = transactions.filter(x=>x.date===todayKey() && x.type==="expense").reduce((s,x)=>s+x.amount,0);
  const todayIncome = transactions.filter(x=>x.date===todayKey() && x.type==="income").reduce((s,x)=>s+x.amount,0);
  const balance = initialBalance + transactions.filter(x=>x.type==="income").reduce((s,x)=>s+x.amount,0) - transactions.filter(x=>x.type==="expense").reduce((s,x)=>s+x.amount,0);
  const savedTotal = goals.reduce((s,g)=>s+g.saved,0);
  const filtered = transactions.filter(x => `${x.category} ${x.description}`.toLowerCase().includes(query.toLowerCase()));
  const chartData = ["01","02","03","04","05","06","07"].map(day => {
    const d = `${monthPrefix}-${day}`;
    return { day, income: transactions.filter(x=>x.date===d&&x.type==="income").reduce((s,x)=>s+x.amount,0), expense: transactions.filter(x=>x.date===d&&x.type==="expense").reduce((s,x)=>s+x.amount,0) };
  });

  async function saveTransaction(e: React.FormEvent) {
    e.preventDefault();
    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0) return;
    const record: Transaction = {
      id: editing?.id ?? crypto.randomUUID(), type: kind, amount: value, category,
      description, date, createdAt: editing?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(), syncStatus: "pending"
    };
    await db.transactions.put(record);
    setModal(false); setEditing(null); setAmount(""); setDescription("");
    await refresh();
  }
  function openAdd(type: "expense"|"income") {
    setEditing(null); setKind(type); setCategory(type==="expense"?expenseCategories[0]:incomeCategories[0]);
    setAmount(""); setDescription(""); setDate(todayKey()); setModal(true);
  }
  function openEdit(x: Transaction) {
    setEditing(x); setKind(x.type); setAmount(String(x.amount)); setCategory(x.category);
    setDescription(x.description); setDate(x.date); setModal(true);
  }
  async function removeTransaction(id: string) {
    if (confirm(t.confirmDelete)) { await db.transactions.delete(id); await refresh(); }
  }
  async function savePreferences() {
    await db.preferences.put({ id: "main", language, initialBalance, monthlyBudget });
    setNotice(t.saved); setTimeout(()=>setNotice(""),2200);
  }
  async function addGoal(e: React.FormEvent) {
    e.preventDefault();
    if (!goalName.trim() || Number(goalTarget)<=0) return;
    await db.goals.add({ id: crypto.randomUUID(), name: goalName, target: Number(goalTarget), saved: 0 });
    setGoalName(""); setGoalTarget(""); await refresh();
  }
  async function addToGoal(g: Goal) {
    const raw = prompt(t.amountToAdd);
    const n = Number(raw);
    if (n>0) { await db.goals.put({...g, saved: g.saved+n}); await refresh(); }
  }
  async function backup() {
    const data = await copyBackup();
    const blob = new Blob([JSON.stringify(data,null,2)], {type:"application/json"});
    const a = document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="student-hisab-backup.json"; a.click(); URL.revokeObjectURL(a.href);
  }
  async function restore(file?: File) {
    if (!file || !confirm(t.confirmRestore)) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.transactions) || !Array.isArray(data.goals)) throw new Error("Invalid backup");
      await db.transaction("rw", db.transactions, db.goals, async()=>{
        await db.transactions.bulkPut(data.transactions); await db.goals.bulkPut(data.goals);
      });
      await refresh(); setNotice(t.restored);
    } catch { setNotice(t.restoreError); }
  }
  async function syncCloud() {
    if (!supabase || !navigator.onLine) { setNotice(t.cloudNotReady); return; }
    setNotice(t.syncing);
    // Cloud sync is deliberately opt-in after Supabase configuration and SQL setup.
    setNotice(t.cloudSetupNeeded);
  }

  const nav = [
    ["dashboard", LayoutDashboard, t.dashboard], ["transactions", Receipt, t.transactions],
    ["savings", PiggyBank, t.savings], ["reports", ChartNoAxesCombined, t.reports],
    ["settings", Settings, t.settings]
  ] as const;

 if (authLoading) {
  return <div>Loading...</div>;
}

if (!user && !guestMode) {
  return (
    <AuthScreen
      onGuest={() => {
        localStorage.setItem("student-hisab-guest", "true");
        setGuestMode(true);
      }}
      onAuthenticated={() => {
        localStorage.removeItem("student-hisab-guest");
      }}
    />
  );
}
return (
  <main className="app-shell">
  <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><Wallet size={22}/></div><div><b>Student Hisab</b><small>STUDENT FINANCE</small></div></div>
      <div className="nav-label">{t.menu}</div>
      {nav.map(([id,Icon,label])=><button key={id} className={`nav-item ${tab===id?"active":""}`} onClick={()=>setTab(id)}><Icon size={19}/>{label}</button>)}
      <div className="sidebar-bottom"><span className={`status-dot ${online?"":"offline"}`}></span>{online?t.online:t.offline}<small>v1.0.0</small></div>
    </aside>

    <section className="main-area">
      <header className="topbar"><div><span className="eyebrow">STUDENT HISAB / {t[tab]}</span><h1>{t[tab]}</h1></div>
        <div className="top-actions"><span className={`connection ${online?"":"is-offline"}`}>{online?<Wifi size={15}/>:<WifiOff size={15}/>} {online?t.online:t.offline}</span><button className="avatar">M</button></div>
      </header>

      {tab==="dashboard" && <div className="content">
        <div className="welcome-row"><div><h2>{t.hello}</h2><p>{t.welcomeText}</p></div><button className="primary" onClick={()=>openAdd("expense")}><Plus size={17}/>{t.addExpense}</button></div>
        <div className="stats-grid">
          <Stat icon={<Wallet/>} label={t.totalBalance} value={balance} tone="green"/>
          <Stat icon={<TrendingUp/>} label={t.monthlyIncome} value={income} tone="blue"/>
          <Stat icon={<TrendingDown/>} label={t.monthlyExpenses} value={expenses} tone="red"/>
          <Stat icon={<PiggyBank/>} label={t.totalSavings} value={savedTotal} tone="purple"/>
        </div>
        <div className="two-col">
          <div className="panel"><div className="panel-heading"><div><h3>{t.cashFlow}</h3><p>{t.weekOverview}</p></div><span className="tag">{t.thisMonth}</span></div>
            <div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1ef"/><XAxis dataKey="day" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false} width={38}/><Tooltip/><Bar dataKey="income" fill="#15966d" radius={[5,5,0,0]}/><Bar dataKey="expense" fill="#ef7770" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div>
            <div className="legend"><span><i className="green-dot"/> {t.income}</span><span><i className="red-dot"/> {t.expense}</span></div>
          </div>
          <div className="panel budget-panel"><div className="panel-heading"><div><h3>{t.monthlyBudget}</h3><p>{t.budgetProgress}</p></div><span className="budget-icon">৳</span></div>
            <div className="budget-number">৳{Math.max(0,monthlyBudget-expenses).toLocaleString("en-BD")}<small> / ৳{monthlyBudget.toLocaleString("en-BD")}</small></div>
            <div className="progress"><span style={{width:`${Math.min(100,monthlyBudget?expenses/monthlyBudget*100:0)}%`}}/></div>
            <div className="budget-foot"><span>{t.used}: {Math.round(monthlyBudget?expenses/monthlyBudget*100:0)}%</span><b>{t.remaining}</b></div>
            <div className="mini-stats"><div><small>{t.todayIncome}</small><b className="positive">+৳{todayIncome.toLocaleString("en-BD")}</b></div><div><small>{t.todayExpenses}</small><b className="negative">−৳{todayExpense.toLocaleString("en-BD")}</b></div></div>
          </div>
        </div>
        <div className="panel"><div className="panel-heading"><div><h3>{t.recentTransactions}</h3><p>{t.latestActivity}</p></div><button className="text-button" onClick={()=>setTab("transactions")}>{t.viewAll}</button></div><TransactionList items={transactions.slice(0,5)} onEdit={openEdit} onDelete={removeTransaction} t={t}/></div>
        <div className="quick-actions"><button onClick={()=>openAdd("expense")}><ArrowDownCircle/> {t.addExpense}</button><button onClick={()=>openAdd("income")}><ArrowUpCircle/> {t.addIncome}</button><button onClick={()=>setTab("savings")}><PiggyBank/> {t.addSavings}</button><button onClick={()=>setTab("reports")}><ChartNoAxesCombined/> {t.viewReports}</button></div>
      </div>}

      {tab==="transactions" && <div className="content"><div className="section-actions"><div className="search-box"><Search size={17}/><input placeholder={t.searchTransactions} value={query} onChange={e=>setQuery(e.target.value)}/></div><button className="primary" onClick={()=>openAdd("expense")}><Plus size={17}/>{t.addTransaction}</button></div><div className="panel"><TransactionList items={filtered} onEdit={openEdit} onDelete={removeTransaction} t={t}/></div></div>}

      {tab==="savings" && <div className="content"><div className="panel"><div className="panel-heading"><div><h3>{t.savingsGoals}</h3><p>{t.savingsDescription}</p></div><PiggyBank className="panel-icon"/></div><form className="goal-form" onSubmit={addGoal}><input required placeholder={t.goalName} value={goalName} onChange={e=>setGoalName(e.target.value)}/><input required type="number" min="1" placeholder={t.targetAmount} value={goalTarget} onChange={e=>setGoalTarget(e.target.value)}/><button className="primary"><Plus size={16}/>{t.createGoal}</button></form>{goals.length===0?<Empty text={t.noGoals}/>:goals.map(g=><div className="goal-card" key={g.id}><div className="goal-top"><b>{g.name}</b><span>৳{g.saved.toLocaleString("en-BD")} / ৳{g.target.toLocaleString("en-BD")}</span></div><div className="progress"><span style={{width:`${Math.min(100,g.saved/g.target*100)}%`}}/></div><div className="goal-bottom"><small>{Math.round(g.saved/g.target*100)}% {t.completed}</small><button className="text-button" onClick={()=>addToGoal(g)}>{t.addSavings}</button></div></div>)}</div></div>}

      {tab==="reports" && <div className="content"><div className="stats-grid"><Stat icon={<TrendingUp/>} label={t.monthlyIncome} value={income} tone="green"/><Stat icon={<TrendingDown/>} label={t.monthlyExpenses} value={expenses} tone="red"/><Stat icon={<Wallet/>} label={t.netSavings} value={income-expenses} tone="blue"/></div><div className="panel"><div className="panel-heading"><div><h3>{t.incomeVsExpense}</h3><p>{t.weekOverview}</p></div><button className="secondary" onClick={()=>exportCsv(transactions)}><Download size={16}/> CSV</button></div><div className="chart tall"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="day"/><YAxis/><Tooltip/><Bar dataKey="income" fill="#15966d"/><Bar dataKey="expense" fill="#ef7770"/></BarChart></ResponsiveContainer></div></div><div className="panel"><h3>{t.categoryBreakdown}</h3>{expenseCategories.map(c=>{const n=monthTx.filter(x=>x.type==="expense"&&x.category===c).reduce((s,x)=>s+x.amount,0);return n>0?<div className="category-row" key={c}><span>{c}</span><b>৳{n.toLocaleString("en-BD")}</b></div>:null})}</div></div>}

      {tab==="settings" && <div className="content settings-content"><div className="panel"><h3>{t.preferences}</h3><div className="setting-row"><div><b>{t.language}</b><small>{t.languageDescription}</small></div><select value={language} onChange={e=>setLanguage(e.target.value as Language)}><option value="bn">বাংলা</option><option value="en">English</option><option value="bl">Banglish</option></select></div><div className="setting-row"><div><b>{t.initialBalance}</b><small>{t.initialBalanceDescription}</small></div><input type="number" value={initialBalance} onChange={e=>setInitialBalance(Number(e.target.value))}/></div><div className="setting-row"><div><b>{t.monthlyBudget}</b><small>{t.setBudget}</small></div><input type="number" value={monthlyBudget} onChange={e=>setMonthlyBudget(Number(e.target.value))}/></div><button className="primary" onClick={savePreferences}>{t.saveSettings}</button>{notice&&<p className="notice">{notice}</p>}</div>
        <div className="panel"><h3>{t.dataProtection}</h3><p className="muted">{t.backupExplanation}</p><div className="backup-actions"><button className="secondary" onClick={backup}><Download size={16}/>{t.downloadBackup}</button><label className="secondary file-label"><Upload size={16}/>{t.restoreBackup}<input type="file" accept="application/json" onChange={e=>restore(e.target.files?.[0])}/></label><button className="secondary" onClick={()=>exportCsv(transactions)}><Download size={16}/>{t.exportCsv}</button></div><button className="secondary" onClick={syncCloud}>☁ {t.cloudSync}</button></div>
        <div className="panel"><h3>{t.about}</h3><div className="about-brand"><div className="brand-icon"><Wallet/></div><div><b>Student Hisab</b><small>Version 1.0.0 · Student Finance</small></div></div><p><b>{t.createdBy}:</b> Mazharul Islam</p><p className="muted">© 2026 Mazharul Islam. All Rights Reserved.</p></div>
      </div>}
    </section>

    {modal&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false)}}><form className="modal" onSubmit={saveTransaction}><div className="modal-head"><h2>{editing?t.editTransaction:t.addTransaction}</h2><button type="button" className="icon-button" onClick={()=>setModal(false)}><X/></button></div><div className="type-switch"><button type="button" className={kind==="expense"?"selected":""} onClick={()=>{setKind("expense");setCategory(expenseCategories[0])}}>{t.expense}</button><button type="button" className={kind==="income"?"selected income-selected":""} onClick={()=>{setKind("income");setCategory(incomeCategories[0])}}>{t.income}</button></div><label>{t.amount}<input autoFocus required type="number" min="0.01" step="0.01" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="0.00"/></label><label>{t.category}<select value={category} onChange={e=>setCategory(e.target.value)}>{(kind==="expense"?expenseCategories:incomeCategories).map(c=><option key={c}>{c}</option>)}</select></label><label>{t.description}<input value={description} onChange={e=>setDescription(e.target.value)} placeholder={t.descriptionPlaceholder}/></label><label>{t.date}<input required type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><button className="primary full" type="submit">{editing?t.update:t.saveTransaction}</button></form></div>}
    <nav className="mobile-nav">{nav.map(([id,Icon,label])=><button key={id} className={tab===id?"active":""} onClick={()=>setTab(id)}><Icon size={19}/><span>{label}</span></button>)}</nav>
  </main>
);
}

function Stat({icon,label,value,tone}:{icon:React.ReactNode;label:string;value:number;tone:string}) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><small>{label}</small><strong>৳{value.toLocaleString("en-BD",{maximumFractionDigits:2})}</strong></div>;
}
function Empty({text}:{text:string}) { return <div className="empty">{text}</div>; }
function TransactionList({items,onEdit,onDelete,t}:{items:Transaction[];onEdit:(x:Transaction)=>void;onDelete:(id:string)=>void;t:typeof dictionaries.bn}) {
  if(!items.length) return <Empty text={t.noTransactions}/>;
  return <div className="transaction-list">{items.map(x=><div className="transaction" key={x.id}><div className={`transaction-icon ${x.type}`}>{x.type==="income"?<TrendingUp size={18}/>:<TrendingDown size={18}/>}</div><div className="transaction-main"><b>{x.category}</b><small>{x.description||x.category} · {x.date}</small></div><strong className={x.type==="income"?"positive":"negative"}>{x.type==="income"?"+":"−"}৳{x.amount.toLocaleString("en-BD")}</strong><button className="row-action" onClick={()=>onEdit(x)} aria-label="Edit"><Pencil size={15}/></button><button className="row-action danger" onClick={()=>onDelete(x.id)} aria-label="Delete"><Trash2 size={15}/></button></div>)}</div>;
}