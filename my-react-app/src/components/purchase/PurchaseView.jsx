import React, { useState } from 'react';
import { AlertCircle, Plus } from 'lucide-react';
import { idPlans } from '../../data/plansData';

const PurchaseView = () => {
  const [sel, setSel] = useState(null);
  const [done, setDone] = useState(false);

  const buy = () => {
    if (sel === null) return;
    setDone(true);
    setTimeout(() => {
      setDone(false);
      setSel(null);
    }, 2500);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Info Banner */}
      <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] p-5 flex items-start gap-3">
        <AlertCircle size={17} className="text-[#7C3AED] shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-[#1E1B4B]">About WYN READY IDs</p>
          <p className="text-sm text-[#6D28D9] mt-0.5">
            Each ID grants one student full access to the mock interview platform. Unused IDs
            never expire and can be reassigned at any time.
          </p>
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {idPlans.map((plan, i) => (
          <button
            key={i}
            onClick={() => setSel(i)}
            className={`rounded-2xl p-5 sm:p-6 border-2 text-left transition-all duration-200 ${
              sel === i
                ? 'border-[#7C3AED] shadow-lg shadow-purple-100 scale-[1.03]'
                : 'border-[rgba(109,40,217,0.12)] hover:border-[#7C3AED]/40 bg-white'
            }`}
            style={
              plan.popular
                ? { background: 'linear-gradient(135deg,#6D28D9,#7C3AED)' }
                : {}
            }
          >
            {plan.popular && (
              <span className="inline-block bg-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-full mb-3 border border-white/30">
                Most Popular
              </span>
            )}
            <h3
              className={`font-bold text-lg ${
                plan.popular ? 'text-white' : 'text-[#1E1B4B]'
              }`}
            >
              {plan.name}
            </h3>
            <div className="mt-2 mb-1">
              <span
                className={`text-2xl sm:text-3xl font-extrabold ${
                  plan.popular ? 'text-white' : 'text-[#1E1B4B]'
                }`}
              >
                ₹{plan.price.toLocaleString()}
              </span>
            </div>
            <p
              className={`text-sm ${
                plan.popular ? 'text-white/80' : 'text-[#6D28D9]'
              }`}
            >
              {plan.ids} IDs · ₹{plan.perUnit}/ID
            </p>
            <div
              className={`mt-4 flex items-center gap-2 text-sm font-semibold ${
                plan.popular ? 'text-white' : 'text-[#7C3AED]'
              }`}
            >
              <Plus size={13} /> {plan.ids} IDs included
            </div>
          </button>
        ))}
      </div>

      {/* Order Summary */}
      {sel !== null && (
        <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] p-5 sm:p-6">
          <h3 className="font-bold text-[#1E1B4B] mb-4">Order Summary</h3>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-[#6D28D9]">{idPlans[sel].name}</span>
            <span className="font-mono font-bold text-[#1E1B4B]">
              ₹{idPlans[sel].price.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-[#6D28D9]">GST (18%)</span>
            <span className="font-mono font-bold text-[#1E1B4B]">
              ₹{Math.round(idPlans[sel].price * 0.18).toLocaleString()}
            </span>
          </div>
          <div className="border-t border-[rgba(109,40,217,0.12)] my-3" />
          <div className="flex justify-between font-bold mb-5">
            <span className="text-[#1E1B4B]">Total</span>
            <span className="font-mono text-[#7C3AED]">
              ₹{Math.round(idPlans[sel].price * 1.18).toLocaleString()}
            </span>
          </div>
          <button
            onClick={buy}
            className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
              done
                ? 'bg-emerald-600 text-white'
                : 'bg-[#7C3AED] text-white hover:bg-[#7C3AED]/90'
            }`}
          >
            {done
              ? '✓ Purchase Successful!'
              : `Proceed to Payment — ₹${Math.round(idPlans[sel].price * 1.18).toLocaleString()}`}
          </button>
        </div>
      )}

      {/* ID Balance */}
      <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] p-5 sm:p-6">
        <h3 className="font-bold text-[#1E1B4B] mb-4">Your ID Balance</h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            ['5', 'Available IDs'],
            ['10', 'Total Purchased'],
            ['5', 'Assigned'],
          ].map(([v, l]) => (
            <div
              key={l}
              className="bg-[#EDE9FE]/40 rounded-xl p-4 text-center border border-[rgba(109,40,217,0.12)]"
            >
              <p className="text-xl sm:text-2xl font-extrabold text-[#7C3AED]">{v}</p>
              <p className="text-xs text-[#6D28D9] mt-1">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PurchaseView;