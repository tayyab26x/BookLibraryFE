import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api"; // ✅ use api.js

function MembershipPage() {
  const navigate = useNavigate();
  const [loadingPlan, setLoadingPlan] = useState(null);

  const plans = [
    {
      name: "Basic",
      price: 500,
      display: "$5 / month",
      features: ["Access to 10 books", "Standard Support", "Community Access"],
      gradient: "from-indigo-400 to-blue-500",
    },
    {
      name: "Premium",
      price: 1000,
      display: "$10 / month",
      features: ["Unlimited Books", "Priority Support", "Offline Reading"],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      name: "Elite",
      price: 2000,
      display: "$20 / month",
      features: ["All Premium Features", "Early Access to New Books", "1-on-1 Support"],
      gradient: "from-amber-400 to-orange-500",
    },
  ];

  const handleJoinNow = async (plan) => {
    setLoadingPlan(plan.name);
    try {
      // ✅ Use api.js for consistent headers + token
      const response = await api.post("accounts/payments/checkout/", {
        price_cents: plan.price,
        name: plan.name,
      });

      if (response.data.url) {
        window.location.href = response.data.url; // redirect to Stripe checkout
      }
    } catch (err) {
      console.error(err);
      alert("Failed to create Stripe session.");
      setLoadingPlan(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">
      <h1 className="text-4xl font-bold text-white mb-10 drop-shadow-lg">
        Membership Plans
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden transform hover:scale-105 transition duration-300"
          >
            <div className={`p-6 bg-gradient-to-r ${plan.gradient} text-white`}>
              <h2 className="text-2xl font-semibold">{plan.name}</h2>
              <p className="text-lg mt-2">{plan.display}</p>
            </div>
            <div className="p-6 space-y-3">
              <ul className="text-gray-700 space-y-2">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-green-500">✔</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleJoinNow(plan)}
                disabled={loadingPlan === plan.name}
                className={`w-full mt-6 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-semibold py-2 rounded-lg shadow-md hover:opacity-90 transition ${
                  loadingPlan === plan.name ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loadingPlan === plan.name ? "Processing..." : "Join Now"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MembershipPage;
