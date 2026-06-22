import BalanceCard from "../components/wallet/BalanceCard";
import TransactionList from "../components/wallet/TransactionList";
import SendMoney from "../components/wallet/SendMoney";
import FraudAlert from "../components/wallet/FraudAlert";

export default function Dashboard() {
  return (
    <div className="space-y-6">

      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          Welcome back, Ankit 👋
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Manage your wallet & transactions
        </p>
      </div>

      {/* Balance Card — Full Width */}
      <BalanceCard />

      {/* Fraud Alert */}
      <FraudAlert />

      {/* Send Money + Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SendMoney />
        <TransactionList limit={4} />
      </div>

    </div>
  );
}