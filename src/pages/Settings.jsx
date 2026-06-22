import { useState } from "react";
import { Shield, Bell, Eye, EyeOff } from "lucide-react";

export default function Settings() {
  const [form, setForm] = useState({
    name: "Ankit",
    email: "ankit@example.com",
    phone: "9876543210",
    upi: "ankit@upi",
  });
  const [showPin, setShowPin] = useState(false);
  const [pin, setPin] = useState("****");
  const [toggles, setToggles] = useState({
    notifications: true,
    fraudAlerts: true,
    twoFactor: true,
    darkMode: false,
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleToggle = (key) => {
    setToggles({ ...toggles, [key]: !toggles[key] });
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">

      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Settings</h1>
        <p className="text-sm text-gray-400 mt-1">Manage your account & security</p>
      </div>

      {/* Profile */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 space-y-4">
        <h2 className="text-base font-bold text-gray-800 dark:text-white">Profile</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: "Full Name", name: "name", type: "text" },
            { label: "Email", name: "email", type: "email" },
            { label: "Phone", name: "phone", type: "tel" },
            { label: "UPI ID", name: "upi", type: "text" },
          ].map((field) => (
            <div key={field.name}>
              <label className="text-xs text-gray-500 dark:text-gray-400 mb-1.5 block font-medium">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 space-y-4">
        <div className="flex items-center gap-2">
          <Shield size={18} className="text-emerald-500" />
          <h2 className="text-base font-bold text-gray-800 dark:text-white">Security</h2>
        </div>

        {/* PIN */}
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1.5 block font-medium">
            Transaction PIN
          </label>
          <div className="relative">
            <input
              type={showPin ? "text" : "password"}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition pr-10"
            />
            <button
              onClick={() => setShowPin(!showPin)}
              className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
            >
              {showPin ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-3">
          {[
            { label: "Push Notifications", key: "notifications", icon: Bell },
            { label: "Fraud Alerts", key: "fraudAlerts", icon: Shield },
            { label: "Two-Factor Authentication", key: "twoFactor", icon: Shield },
          ].map(({ label, key, icon: Icon }) => (
            <div key={key} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon size={16} className="text-gray-400" />
                <span className="text-sm text-gray-600 dark:text-gray-300">{label}</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={toggles[key]}
                  onChange={() => handleToggle(key)}
                  className="sr-only peer"
                />
                <div className="w-10 h-5 bg-gray-200 dark:bg-gray-600 rounded-full peer peer-checked:bg-emerald-500 transition-all after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className={`w-full py-3 rounded-xl font-medium transition text-white ${
          saved ? "bg-green-500" : "bg-emerald-500 hover:bg-emerald-600"
        }`}
      >
        {saved ? "✅ Saved Successfully!" : "Save Changes"}
      </button>

    </div>
  );
}