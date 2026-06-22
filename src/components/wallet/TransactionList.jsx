import { ArrowUpRight, ArrowDownLeft, Shield } from "lucide-react";
import { transactions } from "../../data/mockData";
import { useState } from "react";
import { useSearch } from "../../context/SearchContext";

export default function TransactionList({ limit }) {
  const [filter, setFilter] = useState("All");
  const { query } = useSearch();

  const filters = ["All", "Credit", "Debit", "Pending", "Blocked"];

  const filtered = transactions
    .filter((t) => {
      // Tab filter
      if (filter === "Credit") return t.type === "credit";
      if (filter === "Debit") return t.type === "debit";
      if (filter === "Pending") return t.status === "Pending";
      if (filter === "Blocked") return t.status === "Blocked";
      return true;
    })
    .filter((t) => {
      // Search filter
      if (!query) return true;
      return (
        t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.category.toLowerCase().includes(query.toLowerCase()) ||
        t.status.toLowerCase().includes(query.toLowerCase()) ||
        t.amount.toString().includes(query)
      );
    })
    .slice(0, limit || transactions.length);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-800 dark:text-white">
            Transactions
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            {query ? `"${query}" ke results` : "Recent activity"}
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition ${
              filter === f
                ? "bg-emerald-500 text-white"
                : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-emerald-900"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">
            No transactions found {query && `for "${query}"`}
          </p>
        ) : (
          filtered.map((txn) => (
            <div
              key={txn.id}
              className="flex items-center justify-between py-2.5 border-b border-gray-50 dark:border-gray-700 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                  txn.status === "Blocked"
                    ? "bg-red-100 dark:bg-red-900 text-red-500"
                    : txn.type === "credit"
                    ? "bg-emerald-100 dark:bg-emerald-900 text-emerald-600"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                }`}>
                  {txn.status === "Blocked" ? <Shield size={16} /> : txn.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    {txn.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    {txn.category} • {txn.date}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className={`text-sm font-bold ${
                  txn.status === "Blocked"
                    ? "text-red-500 line-through"
                    : txn.type === "credit"
                    ? "text-emerald-500"
                    : "text-gray-800 dark:text-white"
                }`}>
                  {txn.type === "credit" ? "+" : "-"}₹{txn.amount.toLocaleString("en-IN")}
                </p>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  txn.status === "Success"
                    ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
                    : txn.status === "Pending"
                    ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300"
                    : "bg-red-100 text-red-500 dark:bg-red-900 dark:text-red-300"
                }`}>
                  {txn.status}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}