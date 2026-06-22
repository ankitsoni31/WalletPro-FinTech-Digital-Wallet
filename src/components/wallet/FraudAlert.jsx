import { Shield, AlertTriangle, Info, X, CheckCircle } from "lucide-react";
import { useState } from "react";
import { fraudAlerts } from "../../data/mockData";

export default function FraudAlert() {
  const [alerts, setAlerts] = useState(fraudAlerts);
  const [dismissed, setDismissed] = useState([]);

  const dismiss = (id) => {
    setAlerts(alerts.filter((a) => a.id !== id));
    setDismissed([...dismissed, id]);
  };

  const severityConfig = {
    high: {
      bg: "bg-red-50 dark:bg-red-900/30",
      border: "border-red-200 dark:border-red-800",
      icon: AlertTriangle,
      iconColor: "text-red-500",
      badge: "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300",
      label: "High Risk",
    },
    medium: {
      bg: "bg-yellow-50 dark:bg-yellow-900/30",
      border: "border-yellow-200 dark:border-yellow-800",
      icon: AlertTriangle,
      iconColor: "text-yellow-500",
      badge: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300",
      label: "Medium Risk",
    },
    low: {
      bg: "bg-blue-50 dark:bg-blue-900/30",
      border: "border-blue-200 dark:border-blue-800",
      icon: Info,
      iconColor: "text-blue-500",
      badge: "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300",
      label: "Low Risk",
    },
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
            <Shield size={18} className="text-red-500" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-800 dark:text-white">
              Fraud Alerts
            </h2>
            <p className="text-xs text-gray-400">
              {alerts.length} active {alerts.length === 1 ? "alert" : "alerts"}
            </p>
          </div>
        </div>

        {alerts.length > 0 && (
          <button
            onClick={() => setAlerts([])}
            className="text-xs text-gray-400 hover:text-red-500 transition font-medium"
          >
            Dismiss All
          </button>
        )}
      </div>

      {/* Alerts List */}
      {alerts.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle size={24} className="text-emerald-500" />
          </div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
            All Clear!
          </p>
          <p className="text-xs text-gray-400 mt-1">
            No fraud alerts at this time
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => {
            const config = severityConfig[alert.severity];
            const Icon = config.icon;
            return (
              <div
                key={alert.id}
                className={`flex items-start gap-3 p-3.5 rounded-xl border ${config.bg} ${config.border} transition`}
              >
                {/* Icon */}
                <div className="shrink-0 mt-0.5">
                  <Icon size={18} className={config.iconColor} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${config.badge}`}>
                      {config.label}
                    </span>
                    <span className="text-xs text-gray-400">{alert.time}</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-200">
                    {alert.message}
                  </p>
                </div>

                {/* Dismiss */}
                <button
                  onClick={() => dismiss(alert.id)}
                  className="shrink-0 p-1 hover:bg-white/50 dark:hover:bg-gray-700 rounded-lg transition text-gray-400 hover:text-gray-600"
                >
                  <X size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}