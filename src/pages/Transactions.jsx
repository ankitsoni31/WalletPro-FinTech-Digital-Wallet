import TransactionList from "../components/wallet/TransactionList";
import { transactions } from "../data/mockData";

const stats = [
  { label: "Total Transactions", value: transactions.length, color: "text-indigo-500" },
  { label: "Successful", value: transactions.filter(t => t.status === "Success").length, color: "text-emerald-500" },
  { label: "Pending", value: transactions.filter(t => t.status === "Pending").length, color: "text-yellow-500" },
  { label: "Blocked", value: transactions.filter(t => t.status === "Blocked").length, color: "text-red-500" },
];

export default function Transactions() {
  return (
    <div className="space-y-6">

      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          Transactions
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Your complete transaction history
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 text-center"
          >
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Full Transaction List */}
      <TransactionList />

    </div>
  );
}