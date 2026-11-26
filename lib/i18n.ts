export type Language = "en"|"bn"|"bl";
const bn = {
 dashboard:"ড্যাশবোর্ড",transactions:"লেনদেন",savings:"সঞ্চয়",reports:"রিপোর্ট",settings:"সেটিংস",menu:"মেনু",
 online:"অনলাইন",offline:"অফলাইন",hello:"আসসালামু আলাইকুম!",welcomeText:"আপনার দৈনন্দিন অর্থের হিসাব এক জায়গায় রাখুন।",
 totalBalance:"মোট ব্যালেন্স",monthlyIncome:"মাসিক আয়",monthlyExpenses:"মাসিক খরচ",totalSavings:"মোট সঞ্চয়",
 cashFlow:"আয় ও ব্যয়ের হিসাব",weekOverview:"সাম্প্রতিক সময়ের সারাংশ",thisMonth:"এই মাস",income:"আয়",expense:"খরচ",
 monthlyBudget:"মাসিক বাজেট",budgetProgress:"বাজেটের অগ্রগতি",used:"ব্যবহৃত",remaining:"অবশিষ্ট",
 todayIncome:"আজকের আয়",todayExpenses:"আজকের খরচ",recentTransactions:"সাম্প্রতিক লেনদেন",latestActivity:"আপনার সর্বশেষ আর্থিক কার্যক্রম",
 viewAll:"সব দেখুন",addExpense:"খরচ যোগ",addIncome:"আয় যোগ",addSavings:"সঞ্চয় যোগ",viewReports:"রিপোর্ট দেখুন",
 addTransaction:"লেনদেন যোগ",searchTransactions:"লেনদেন খুঁজুন...",savingsGoals:"সঞ্চয়ের লক্ষ্য",savingsDescription:"আপনার লক্ষ্য তৈরি করুন এবং অগ্রগতি দেখুন",
 goalName:"লক্ষ্যের নাম",targetAmount:"লক্ষ্যের পরিমাণ (৳)",createGoal:"লক্ষ্য তৈরি",noGoals:"এখনো কোনো সঞ্চয়ের লক্ষ্য নেই।",
 completed:"সম্পন্ন",amountToAdd:"কত টাকা সঞ্চয় যোগ করবেন?",netSavings:"নিট সঞ্চয়",incomeVsExpense:"আয় বনাম খরচ",
 categoryBreakdown:"খাতভিত্তিক খরচ",preferences:"পছন্দসমূহ",language:"ভাষা",languageDescription:"অ্যাপের ভাষা নির্বাচন করুন",
 initialBalance:"প্রাথমিক ব্যালেন্স",initialBalanceDescription:"অ্যাপ ব্যবহারের শুরুতে আপনার কাছে থাকা টাকা",
 setBudget:"আপনার মাসিক খরচের সীমা",saveSettings:"সেটিংস সংরক্ষণ",saved:"সেটিংস সংরক্ষিত হয়েছে",
 dataProtection:"ডেটা সুরক্ষা ও ব্যাকআপ",backupExplanation:"আপনার তথ্য এই ডিভাইসের IndexedDB-তে সংরক্ষিত থাকে। ডিভাইস রিসেট বা ব্রাউজারের ডেটা মুছে গেলে লোকাল তথ্য হারাতে পারে। নিয়মিত ব্যাকআপ ডাউনলোড করুন এবং ক্লাউডে Sync সম্পন্ন হয়েছে নিশ্চিত করুন।",
 downloadBackup:"ব্যাকআপ ডাউনলোড",restoreBackup:"ব্যাকআপ রিস্টোর",exportCsv:"CSV এক্সপোর্ট",cloudSync:"ক্লাউড Sync",
 confirmDelete:"এই লেনদেনটি মুছে ফেলবেন?",confirmRestore:"ব্যাকআপ থেকে তথ্য যোগ/আপডেট করবেন?",restored:"ব্যাকআপ রিস্টোর হয়েছে।",
 restoreError:"ব্যাকআপ ফাইলটি পড়া যায়নি।",cloudNotReady:"ইন্টারনেট সংযোগ বা Supabase কনফিগারেশন নেই।",syncing:"Sync প্রস্তুত করা হচ্ছে...",
 cloudSetupNeeded:"ক্লাউড Sync চালুর আগে Supabase SQL ও নিরাপত্তা সেটআপ সম্পন্ন করুন।",
 about:"অ্যাপ পরিচিতি",createdBy:"নির্মাতা",editTransaction:"লেনদেন সম্পাদনা",update:"আপডেট",amount:"টাকার পরিমাণ",
category:"ক্যাটাগরি",description:"বিবরণ",descriptionPlaceholder:"কী জন্য লেনদেন?",date:"তারিখ",saveTransaction:"সংরক্ষণ",
noTransactions:"এখনো কোনো লেনদেন নেই।"
};
const en: typeof bn = {
 dashboard:"Dashboard",transactions:"Transactions",savings:"Savings",reports:"Reports",settings:"Settings",menu:"MENU",
 online:"Online",offline:"Offline",hello:"Welcome back!",welcomeText:"Keep your daily finances organized in one place.",
 totalBalance:"Total Balance",monthlyIncome:"Monthly Income",monthlyExpenses:"Monthly Expenses",totalSavings:"Total Savings",
 cashFlow:"Cash Flow",weekOverview:"Recent activity overview",thisMonth:"This month",income:"Income",expense:"Expense",
 monthlyBudget:"Monthly Budget",budgetProgress:"Budget progress",used:"Used",remaining:"Remaining",
 todayIncome:"Today's income",todayExpenses:"Today's expenses",recentTransactions:"Recent Transactions",latestActivity:"Your latest financial activity",
 viewAll:"View all",addExpense:"Add Expense",addIncome:"Add Income",addSavings:"Add Savings",viewReports:"View Reports",
 addTransaction:"Add Transaction",searchTransactions:"Search transactions...",savingsGoals:"Savings Goals",savingsDescription:"Create a goal and track your progress",
 goalName:"Goal name",targetAmount:"Target amount (৳)",createGoal:"Create Goal",noGoals:"No savings goals yet.",
 completed:"completed",amountToAdd:"How much would you like to add?",netSavings:"Net Savings",incomeVsExpense:"Income vs Expense",
 categoryBreakdown:"Category Breakdown",preferences:"Preferences",language:"Language",languageDescription:"Choose your app language",
 initialBalance:"Initial Balance",initialBalanceDescription:"Money you had when you started using the app",
 setBudget:"Set your monthly spending limit",saveSettings:"Save Settings",saved:"Settings saved",
 dataProtection:"Data Protection & Backup",backupExplanation:"Your data is stored in this device's IndexedDB. Local data may be lost if you reset your device or clear browser data. Download backups regularly and make sure cloud sync has completed.",
 downloadBackup:"Download Backup",restoreBackup:"Restore Backup",exportCsv:"Export CSV",cloudSync:"Cloud Sync",
 confirmDelete:"Delete this transaction?",confirmRestore:"Restore and merge data from this backup?",restored:"Backup restored.",
 restoreError:"Could not read the backup file.",cloudNotReady:"No internet connection or Supabase configuration.",syncing:"Preparing sync...",
 cloudSetupNeeded:"Complete Supabase SQL and security setup before enabling cloud sync.",
 about:"About App",createdBy:"Created & Developed By",editTransaction:"Edit Transaction",update:"Update",amount:"Amount",
 category:"Category",description:"Description",descriptionPlaceholder:"What was this transaction for?",date:"Date",saveTransaction:"Save",
noTransactions:"No transactions yet."
};
const bl: typeof bn = {
 ...en, dashboard:"Dashboard",transactions:"Hisab",savings:"Savings",reports:"Reports",settings:"Settings",
 hello:"Assalamu Alaikum!",welcomeText:"Daily taka-poyshar hisab ek jaygay rakhun.",
 totalBalance:"Total Balance",monthlyIncome:"Monthly Income",monthlyExpenses:"Monthly Khoroch",totalSavings:"Total Savings",
 addExpense:"Khoroch Add",addIncome:"Income Add",addSavings:"Savings Add",viewReports:"Report Dekhun",
 recentTransactions:"Recent Hisab",savingsGoals:"Savings Goal",language:"Language",saveSettings:"Settings Save",
 dataProtection:"Data Backup",about:"About App",createdBy:"Created & Developed By"
};
export const dictionaries = { bn, en, bl };