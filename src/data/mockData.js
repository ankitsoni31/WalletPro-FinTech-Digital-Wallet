// Wallet Balance
export const walletData = {
  balance: 45230.00,
  income: 12500.00,
  expenses: 8320.00,
  savings: 4180.00,
};

// Recent Transactions
export const transactions = [
  { id: "#TXN001", name: "Rahul Sharma", type: "credit", amount: 500, status: "Success", date: "Jul 12, 2024", category: "Transfer", avatar: "R" },
  { id: "#TXN002", name: "Priya Mehta", type: "debit", amount: 1200, status: "Success", date: "Jul 11, 2024", category: "Shopping", avatar: "P" },
  { id: "#TXN003", name: "Netflix", type: "debit", amount: 649, status: "Success", date: "Jul 11, 2024", category: "Subscription", avatar: "N" },
  { id: "#TXN004", name: "Ankit Verma", type: "credit", amount: 2000, status: "Pending", date: "Jul 10, 2024", category: "Transfer", avatar: "A" },
  { id: "#TXN005", name: "Amazon", type: "debit", amount: 3499, status: "Success", date: "Jul 09, 2024", category: "Shopping", avatar: "A" },
  { id: "#TXN006", name: "Unknown Device", type: "debit", amount: 9999, status: "Blocked", date: "Jul 09, 2024", category: "Suspicious", avatar: "?" },
  { id: "#TXN007", name: "Sneha Patil", type: "credit", amount: 750, status: "Success", date: "Jul 08, 2024", category: "Transfer", avatar: "S" },
  { id: "#TXN008", name: "Swiggy", type: "debit", amount: 340, status: "Success", date: "Jul 08, 2024", category: "Food", avatar: "S" },
];

// Fraud Alerts
export const fraudAlerts = [
  { id: 1, message: "Suspicious transaction of ₹9,999 blocked", time: "2 hours ago", severity: "high" },
  { id: 2, message: "New device login detected from Mumbai", time: "5 hours ago", severity: "medium" },
  { id: 3, message: "Multiple failed PIN attempts", time: "1 day ago", severity: "low" },
];

// Analytics Data
export const monthlyData = [
  { month: "Jan", income: 8000, expenses: 5200 },
  { month: "Feb", income: 9500, expenses: 6100 },
  { month: "Mar", income: 7800, expenses: 4900 },
  { month: "Apr", income: 11000, expenses: 7200 },
  { month: "May", income: 10500, expenses: 6800 },
  { month: "Jun", income: 12000, expenses: 7900 },
  { month: "Jul", income: 12500, expenses: 8320 },
];

// Spending Categories
export const categoryData = [
  { name: "Shopping", value: 35 },
  { name: "Food", value: 20 },
  { name: "Subscription", value: 15 },
  { name: "Transfer", value: 20 },
  { name: "Others", value: 10 },
];

// Quick Send Contacts
export const contacts = [
  { name: "Rahul", avatar: "R", upi: "rahul@upi" },
  { name: "Priya", avatar: "P", upi: "priya@upi" },
  { name: "Sneha", avatar: "S", upi: "sneha@upi" },
  { name: "Vikram", avatar: "V", upi: "vikram@upi" },
];