import React, { useState } from 'react';
import {
  FileText,
  Mail,
  RefreshCw,
  Download,
  CheckCircle,
  X,
  AlertCircle,
} from 'lucide-react';

const ReportsView = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [dlId, setDlId] = useState(null);

  const handleSend = () => {
    if (!email) return;
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  const handleDl = (i) => {
    setDlId(i);
    setTimeout(() => setDlId(null), 1800);
  };

  const reports = [
    {
      label: 'Full Student Report',
      desc: 'All students with activity, status and interview scores',
      size: '2.4 MB',
      date: 'Jul 2, 2026',
    },
    {
      label: 'Active Students',
      desc: 'Active students and their mock interview history',
      size: '1.1 MB',
      date: 'Jul 2, 2026',
    },
    {
      label: 'Suspended Students',
      desc: 'Suspended accounts with reason and suspension date',
      size: '0.3 MB',
      date: 'Jul 2, 2026',
    },
    {
      label: 'ID Purchase Ledger',
      desc: 'Revenue and ID purchase history by student',
      size: '0.8 MB',
      date: 'Jun 30, 2026',
    },
    {
      label: 'Monthly Activity Summary',
      desc: 'Interview activity and completion rates — June 2026',
      size: '1.6 MB',
      date: 'Jun 30, 2026',
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Send Email */}
      <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] p-5 sm:p-6">
        <h3 className="font-bold text-[#1E1B4B] mb-1">Send Bulk Report by Email</h3>
        <p className="text-sm text-[#6D28D9] mb-4">
          Send the full college report directly to any email address.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@college.edu.in"
            className="flex-1 min-w-44 bg-[#F5F3FF] border border-[rgba(109,40,217,0.12)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 text-[#1E1B4B] placeholder:text-[#6D28D9]"
          />
          <button
            onClick={handleSend}
            className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              sent
                ? 'bg-emerald-600 text-white'
                : 'bg-[#7C3AED] text-white hover:bg-[#7C3AED]/90'
            }`}
          >
            {sent ? (
              <>
                <CheckCircle size={13} /> Sent!
              </>
            ) : (
              <>
                <Mail size={13} /> Send Report
              </>
            )}
          </button>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[rgba(109,40,217,0.12)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <h3 className="font-bold text-[#1E1B4B]">Available Reports</h3>
          <span className="flex items-center gap-1.5 text-xs text-[#6D28D9]">
            <RefreshCw size={11} /> Updated today
          </span>
        </div>
        <div className="divide-y divide-[rgba(109,40,217,0.08)]">
          {reports.map((r, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 px-5 sm:px-6 py-4 hover:bg-[#EDE9FE]/20 transition-colors group"
            >
              <div className="bg-[#EDE9FE] rounded-xl p-2.5 shrink-0">
                <FileText size={17} className="text-[#7C3AED]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#1E1B4B] text-sm">{r.label}</p>
                <p className="text-xs text-[#6D28D9] mt-0.5">{r.desc}</p>
              </div>
              <div className="text-right shrink-0 hidden sm:block">
                <p className="text-xs font-mono text-[#6D28D9]">{r.size}</p>
                <p className="text-xs text-[#6D28D9]">{r.date}</p>
              </div>
              <div className="flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity w-full sm:w-auto">
                <button
                  onClick={() => handleDl(i)}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    dlId === i
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-[#7C3AED] text-white hover:bg-[#7C3AED]/90'
                  }`}
                >
                  {dlId === i ? (
                    <>
                      <CheckCircle size={11} /> Done
                    </>
                  ) : (
                    <>
                      <Download size={11} /> Download
                    </>
                  )}
                </button>
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EDE9FE] border border-[rgba(109,40,217,0.12)] text-[#6D28D9] hover:text-[#1E1B4B] transition-colors">
                  <Mail size={11} /> Email
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportsView;