import { useState } from "react";
import { Send, CheckCircle, X } from "lucide-react";
import { contacts } from "../../data/mockData";

export default function SendMoney() {
  const [step, setStep] = useState(1); // 1=form, 2=otp, 3=success
  const [selected, setSelected] = useState(null);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");

  const quickAmounts = [500, 1000, 2000, 5000];

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleSend = () => {
    if (!selected) return setError("Please select a contact");
    if (!amount || amount <= 0) return setError("Please enter valid amount");
    if (amount > 45230) return setError("Insufficient balance");
    setError("");
    setStep(2);
  };

  const handleVerifyOtp = () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length < 6) return setError("Enter complete OTP");
    // Mock OTP — 123456
    if (enteredOtp !== "123456") return setError("Invalid OTP. Try 123456");
    setError("");
    setStep(3);
  };

  const handleReset = () => {
    setStep(1);
    setSelected(null);
    setAmount("");
    setNote("");
    setOtp(["", "", "", "", "", ""]);
    setError("");
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">

      {/* Header */}
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-800 dark:text-white">
          Send Money
        </h2>
        <p className="text-xs text-gray-400 mt-0.5">
          Fast & secure transfers
        </p>
      </div>

      {/* Step 1 — Form */}
      {step === 1 && (
        <div className="space-y-4">

          {/* Quick Contacts */}
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-medium">
              Quick Send
            </p>
            <div className="flex gap-3 overflow-x-auto pb-1">
              {contacts.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelected(c)}
                  className={`flex flex-col items-center gap-1.5 shrink-0 transition ${
                    selected?.name === c.name ? "opacity-100" : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition ${
                      selected?.name === c.name
                        ? "bg-emerald-500 text-white ring-2 ring-emerald-300"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                    }`}
                  >
                    {c.avatar}
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {c.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* UPI Input */}
          <div>
            <label className="text-xs text-gray-500 dark:text-gray-400 mb-1.5 block font-medium">
              UPI ID or Mobile
            </label>
            <input
              type="text"
              value={selected ? selected.upi : ""}
              onChange={() => {}}
              placeholder="name@upi or 9876543210"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="text-xs text-gray-500 dark:text-gray-400 mb-1.5 block font-medium">
              Amount (₹)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition"
            />
            {/* Quick Amounts */}
            <div className="flex gap-2 mt-2">
              {quickAmounts.map((q) => (
                <button
                  key={q}
                  onClick={() => setAmount(q)}
                  className="text-xs px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-100 transition font-medium"
                >
                  ₹{q}
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="text-xs text-gray-500 dark:text-gray-400 mb-1.5 block font-medium">
              Note (Optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note..."
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-xs text-red-500 bg-red-50 dark:bg-red-900/30 px-3 py-2 rounded-lg">
              ⚠️ {error}
            </p>
          )}

          {/* Send Button */}
          <button
            onClick={handleSend}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition"
          >
            <Send size={16} />
            Send Money
          </button>
        </div>
      )}

      {/* Step 2 — OTP */}
      {step === 2 && (
        <div className="space-y-5">
          <div className="text-center">
            <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <Send size={24} className="text-emerald-500" />
            </div>
            <p className="text-sm font-semibold text-gray-800 dark:text-white">
              Verify Payment
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Sending ₹{Number(amount).toLocaleString("en-IN")} to {selected?.name}
            </p>
            <p className="text-xs text-emerald-500 mt-1">
              OTP sent to your registered mobile
            </p>
          </div>

          {/* OTP Boxes */}
          <div className="flex justify-center gap-2">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                className="w-10 h-12 text-center text-lg font-bold rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white outline-none focus:border-emerald-400 transition"
              />
            ))}
          </div>

          <p className="text-xs text-center text-gray-400">
            💡 Use OTP: <span className="font-bold text-emerald-500">123456</span>
          </p>

          {error && (
            <p className="text-xs text-red-500 bg-red-50 dark:bg-red-900/30 px-3 py-2 rounded-lg text-center">
              ⚠️ {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => { setStep(1); setError(""); }}
              className="flex-1 border border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-300 font-medium py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              <X size={16} />
              Back
            </button>
            <button
              onClick={handleVerifyOtp}
              className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-xl transition"
            >
              Verify & Pay
            </button>
          </div>
        </div>
      )}

      {/* Step 3 — Success */}
      {step === 3 && (
        <div className="text-center space-y-4 py-4">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle size={32} className="text-emerald-500" />
          </div>
          <div>
            <p className="text-lg font-bold text-gray-800 dark:text-white">
              Payment Successful!
            </p>
            <p className="text-sm text-gray-400 mt-1">
              ₹{Number(amount).toLocaleString("en-IN")} sent to {selected?.name}
            </p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 text-left space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">To</span>
              <span className="font-medium text-gray-800 dark:text-white">{selected?.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">UPI</span>
              <span className="font-medium text-gray-800 dark:text-white">{selected?.upi}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Amount</span>
              <span className="font-medium text-emerald-500">₹{Number(amount).toLocaleString("en-IN")}</span>
            </div>
            {note && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Note</span>
                <span className="font-medium text-gray-800 dark:text-white">{note}</span>
              </div>
            )}
          </div>
          <button
            onClick={handleReset}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-xl transition"
          >
            Send Another Payment
          </button>
        </div>
      )}
    </div>
  );
}