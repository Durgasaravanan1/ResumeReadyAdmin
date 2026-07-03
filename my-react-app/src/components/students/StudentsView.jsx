import React, { useState } from 'react';
import {
  Search,
  Upload,
  CheckCircle,
  XCircle,
  Download,
  Mail,
  X,
  Plus,
  Send,
  AlertCircle,
  Trash2,
} from 'lucide-react';
import ScoreChip from '../common/ScoreChip';
import InterviewBadge from '../common/InterviewBadge';
import Toggle from '../common/Toggle';
import { initialStudents } from '../../data/initialStudents';

const StudentsView = () => {
  const [data, setData] = useState(initialStudents);
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [showUpload, setShowUpload] = useState(false);
  const [uploadOk, setUploadOk] = useState(false);
  const [mailTarget, setMailTarget] = useState(null);
  const [mailAddr, setMailAddr] = useState('');
  const [mailSent, setMailSent] = useState(false);

  const filtered = data.filter((s) => {
    const q = search.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.id.toLowerCase().includes(q)
    ) && (filter === 'all' || s.status === filter);
  });

  const toggle = (id) =>
    setSelected((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const toggleAll = () =>
    setSelected((p) =>
      p.length === filtered.length ? [] : filtered.map((s) => s.id)
    );

  const toggleStatus = (id) =>
    setData((p) =>
      p.map((s) =>
        s.id === id ? { ...s, status: s.status === 'active' ? 'suspended' : 'active' } : s
      )
    );

  const bulkStatus = (status) => {
    setData((p) =>
      p.map((s) => (selected.includes(s.id) ? { ...s, status } : s))
    );
    setSelected([]);
  };

  const handleUpload = () => {
    setUploadOk(true);
    setTimeout(() => {
      setShowUpload(false);
      setUploadOk(false);
    }, 2000);
  };

  const handleMail = () => {
    if (!mailAddr) return;
    setMailSent(true);
    setTimeout(() => {
      setMailSent(false);
      setMailTarget(null);
      setMailAddr('');
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-44">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6D28D9]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, ID…"
            className="w-full bg-white border border-[rgba(109,40,217,0.12)] rounded-xl pl-8 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 text-[#1E1B4B] placeholder:text-[#6D28D9]"
          />
        </div>

        <div className="flex gap-1 bg-white border border-[rgba(109,40,217,0.12)] rounded-xl p-1">
          {['all', 'active', 'suspended'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                filter === f
                  ? 'bg-[#7C3AED] text-white'
                  : 'text-[#6D28D9] hover:text-[#1E1B4B]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowUpload(true)}
          className="flex items-center gap-2 bg-[#7C3AED] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#7C3AED]/90 transition-colors"
        >
          <Upload size={13} /> Bulk Upload
        </button>
      </div>

      {/* Bulk Actions */}
      {selected.length > 0 && (
        <div className="flex items-center gap-3 bg-[#EDE9FE] border border-[rgba(109,40,217,0.12)] rounded-xl px-4 py-2.5 flex-wrap">
          <span className="text-sm font-semibold text-[#1E1B4B]">
            {selected.length} selected
          </span>
          <div className="flex gap-2 ml-auto flex-wrap">
            <button
              onClick={() => bulkStatus('active')}
              className="flex items-center gap-1.5 bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-emerald-700 transition-colors"
            >
              <CheckCircle size={11} /> Activate
            </button>
            <button
              onClick={() => bulkStatus('suspended')}
              className="flex items-center gap-1.5 bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-red-700 transition-colors"
            >
              <XCircle size={11} /> Suspend
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ minWidth: 1000 }}>
            <thead>
              <tr className="bg-[#EDE9FE]/40 border-b border-[rgba(109,40,217,0.12)]">
                <th className="px-4 py-3 w-10">
                  <input
                    type="checkbox"
                    checked={selected.length === filtered.length && filtered.length > 0}
                    onChange={toggleAll}
                    className="rounded accent-purple-600 w-4 h-4 cursor-pointer"
                  />
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider w-24">
                  ID
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider">
                  Student
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider">
                  Branch
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider">
                  Readiness
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider">
                  Phone
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider">
                  Video
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider">
                  Attempts
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider">
                  Int. Status
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider">
                  Last Active
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider">
                  Account
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider">
                  Report
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => (
                <tr
                  key={s.id}
                  className={`border-t border-[rgba(109,40,217,0.08)] hover:bg-[#EDE9FE]/20 transition-colors ${
                    selected.includes(s.id) ? 'bg-[#7C3AED]/5' : ''
                  } ${i % 2 !== 0 ? 'bg-[#EDE9FE]/5' : ''}`}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(s.id)}
                      onChange={() => toggle(s.id)}
                      className="rounded accent-purple-600 w-4 h-4 cursor-pointer"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs font-semibold text-[#7C3AED] bg-[#EDE9FE]/50 px-2 py-1 rounded-lg border border-[rgba(109,40,217,0.12)] whitespace-nowrap">
                      {s.id}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-[#1E1B4B] text-sm leading-tight">
                      {s.name}
                    </div>
                    <div className="text-xs text-[#6D28D9] truncate max-w-[180px]">
                      {s.email}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold text-[#7C3AED]">
                    {s.college}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <ScoreChip value={s.readiness} />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <ScoreChip value={s.phoneScore} />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <ScoreChip value={s.videoScore} />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="font-mono text-xs font-bold text-[#1E1B4B] bg-[#EDE9FE] px-2 py-0.5 rounded-lg border border-[rgba(109,40,217,0.12)]">
                      {s.interviewAttempts}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <InterviewBadge status={s.interviewStatus} />
                  </td>
                  <td className="px-4 py-3 text-xs text-[#6D28D9] whitespace-nowrap">
                    {s.lastActive}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex flex-col items-center gap-0.5">
                      <Toggle
                        checked={s.status === 'active'}
                        onChange={() => toggleStatus(s.id)}
                      />
                      <span
                        className={`text-[10px] font-semibold ${
                          s.status === 'active' ? 'text-emerald-600' : 'text-red-500'
                        }`}
                      >
                        {s.status === 'active' ? 'ON' : 'OFF'}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <button className="flex items-center gap-1 bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20 hover:bg-[#7C3AED] hover:text-white transition-colors px-2 py-1 rounded-lg text-xs font-semibold">
                        <Download size={10} /> PDF
                      </button>
                      <button
                        onClick={() => {
                          setMailTarget(s);
                          setMailAddr(s.email);
                        }}
                        className="flex items-center gap-1 bg-[#EDE9FE] text-[#6D28D9] border border-[rgba(109,40,217,0.12)] hover:bg-[#7C3AED] hover:text-white hover:border-[#7C3AED] transition-colors px-2 py-1 rounded-lg text-xs font-semibold"
                      >
                        <Mail size={10} /> Mail
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-14 text-[#6D28D9] text-sm">
            No students match your search.
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 sm:p-8 w-full max-w-md shadow-2xl border border-[rgba(109,40,217,0.12)] mx-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-xl text-[#1E1B4B]">Bulk Upload Students</h3>
              <button
                onClick={() => setShowUpload(false)}
                className="text-[#6D28D9] hover:text-[#1E1B4B]"
              >
                <X size={20} />
              </button>
            </div>

            {uploadOk ? (
              <div className="text-center py-8">
                <CheckCircle size={48} className="text-emerald-500 mx-auto mb-3" />
                <p className="font-semibold text-[#1E1B4B]">
                  Students uploaded successfully!
                </p>
              </div>
            ) : (
              <>
                <div className="border-2 border-dashed border-[#7C3AED]/30 rounded-xl p-8 text-center bg-[#EDE9FE]/30 hover:bg-[#EDE9FE]/60 transition-colors cursor-pointer mb-4">
                  <Upload size={26} className="text-[#7C3AED] mx-auto mb-2" />
                  <p className="font-semibold text-[#1E1B4B] text-sm">
                    Drop your CSV file here
                  </p>
                  <p className="text-xs text-[#6D28D9] mt-1">or click to browse — max 5MB</p>
                </div>
                <a
                  href="#"
                  className="text-xs text-[#7C3AED] font-semibold underline block text-center mb-5"
                >
                  Download CSV template
                </a>
                <div className="text-xs bg-[#EDE9FE]/50 rounded-lg p-3 mb-5 border border-[rgba(109,40,217,0.12)]">
                  <p className="font-semibold text-[#1E1B4B] mb-1">Required columns:</p>
                  <p className="font-mono text-[#6D28D9]">name, email, phone, department, year</p>
                </div>
                <button
                  onClick={handleUpload}
                  className="w-full bg-[#7C3AED] text-white py-3 rounded-xl font-semibold hover:bg-[#7C3AED]/90 transition-colors text-sm"
                >
                  Upload & Assign IDs
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Mail Modal */}
      {mailTarget && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 sm:p-7 w-full max-w-sm shadow-2xl border border-[rgba(109,40,217,0.12)] mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-[#1E1B4B]">Email Report</h3>
              <button
                onClick={() => setMailTarget(null)}
                className="text-[#6D28D9] hover:text-[#1E1B4B]"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-sm text-[#6D28D9] mb-4">
              Send <span className="font-semibold text-[#1E1B4B]">{mailTarget.name}</span>'s
              individual placement report to:
            </p>
            <input
              value={mailAddr}
              onChange={(e) => setMailAddr(e.target.value)}
              placeholder="recipient@email.com"
              className="w-full bg-[#F5F3FF] border border-[rgba(109,40,217,0.12)] rounded-xl px-4 py-2.5 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 text-[#1E1B4B] placeholder:text-[#6D28D9]"
            />
            {mailSent ? (
              <div className="flex items-center justify-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl py-2.5 text-sm font-semibold">
                <CheckCircle size={14} /> Report sent successfully!
              </div>
            ) : (
              <button
                onClick={handleMail}
                className="w-full bg-[#7C3AED] text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-[#7C3AED]/90 transition-colors flex items-center justify-center gap-2"
              >
                <Send size={13} /> Send Report
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentsView;