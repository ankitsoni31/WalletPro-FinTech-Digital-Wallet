import { ArrowUpRight, ArrowDownLeft, PiggyBank, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { walletData } from "../../data/mockData";

export default function BalanceCard() {
  const [show, setShow] = useState(true);

  const stats = [
    { label: "Income", value: walletData.income, icon: ArrowUpRight, color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900" },
    { label: "Expenses", value: walletData.expenses, icon: ArrowDownLeft, color: "text-red-500", bg: "bg-red-100 dark:bg-red-900" },
    { label: "Savings", value: walletData.savings, icon: PiggyBank, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900" },
  ];

  return (
    <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl p-6 text-white shadow-lg">

      {/* Top Row */}
      <div className="flex items-center justify-between mb-2">
        <p className="text-emerald-100 text-sm font-medium">Total Balance</p>
        <button
          onClick={() => setShow(!show)}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      {/* Balance */}
      <h1 className="text-4xl font-bold mb-1">
        {show ? `₹${walletData.balance.toLocaleString("en-IN")}` : "₹ ••••••"}
      </h1>
      <p className="text-emerald-100 text-xs mb-6">Updated just now</p>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white/10 rounded-xl p-3">
            <div className="flex items-center gap-1.5 mb-1">
              <stat.icon size={14} className="text-white" />
              <span className="text-xs text-emerald-100">{stat.label}</span>
            </div>
            <p className="text-sm font-bold">
              {show ? `₹${stat.value.toLocaleString("en-IN")}` : "••••"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}