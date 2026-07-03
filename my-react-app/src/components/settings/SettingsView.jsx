import React, { useState } from 'react';
import {
  Mail,
  UserCog,
  Lock,
  Palette,
  ChevronRight,
  Globe,
  ShieldCheck,
  Trash2,
  Plus,
  Send,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import Toggle from '../common/Toggle';

const SettingsView = () => {
  const [sTab, setSTab] = useState('email');
  const [domain, setDomain] = useState('');
  const [domains, setDomains] = useState([
    { name: 'mitpune.edu.in', verified: true, verifying: false },
  ]);
  const [senderEmail, setSenderEmail] = useState('noreply@mitpune.edu.in');
  const [senderName, setSenderName] = useState('WYN READY — MIT Pune');
  const [senderSaved, setSenderSaved] = useState(false);

  const addDomain = () => {
    const d = domain.trim().toLowerCase();
    if (!d || domains.find((x) => x.name === d)) return;
    setDomains((p) => [...p, { name: d, verified: false, verifying: false }]);
    setDomain('');
  };

  const verifyDomain = (name) => {
    setDomains((p) =>
      p.map((d) => (d.name === name ? { ...d, verifying: true } : d))
    );
    setTimeout(
      () =>
        setDomains((p) =>
          p.map((d) => (d.name === name ? { ...d, verified: true, verifying: false } : d))
        ),
      2500
    );
  };

  const removeDomain = (name) =>
    setDomains((p) => p.filter((d) => d.name !== name));

  const saveSender = () => {
    setSenderSaved(true);
    setTimeout(() => setSenderSaved(false), 2000);
  };

  const verifiedDomains = domains.filter((d) => d.verified);

  const sTabs = [
    { id: 'email', label: 'Email Sender', icon: Mail },
    { id: 'profile', label: 'Profile', icon: UserCog },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-5">
      {/* Sidebar Tabs */}
      <div className="lg:w-52 shrink-0">
        <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] overflow-hidden">
          {sTabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSTab(id)}
              className={`flex items-center gap-3 w-full px-4 py-3.5 text-sm font-semibold transition-colors border-b border-[rgba(109,40,217,0.12)] last:border-0 text-left ${
                sTab === id
                  ? 'text-[#7C3AED]'
                  : 'text-[#6D28D9] hover:text-[#1E1B4B] hover:bg-[#EDE9FE]/40'
              }`}
              style={sTab === id ? { background: 'rgba(124,58,237,0.07)' } : {}}
            >
              <Icon size={15} style={sTab === id ? { color: '#7C3AED' } : {}} />
              <span className="flex-1">{label}</span>
              {sTab === id && <ChevronRight size={13} className="text-[#7C3AED]" />}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col gap-4">
        {/* Email Sender */}
        {sTab === 'email' && (
          <>
            {/* Domain Verification */}
            <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-1">
                <Globe size={15} className="text-[#7C3AED]" />
                <h3 className="font-bold text-[#1E1B4B]">Domain Verification</h3>
              </div>
              <p className="text-xs text-[#6D28D9] mb-5">
                Add and verify your college domain to enable email sending. Only verified
                domains can be used as sender addresses.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 mb-5">
                <input
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addDomain()}
                  placeholder="yourdomain.edu.in"
                  className="flex-1 bg-[#F5F3FF] border border-[rgba(109,40,217,0.12)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 text-[#1E1B4B] placeholder:text-[#6D28D9] font-mono"
                />
                <button
                  onClick={addDomain}
                  className="flex items-center justify-center gap-2 bg-[#7C3AED] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#7C3AED]/90 transition-colors shrink-0"
                >
                  <Plus size={14} /> Add Domain
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {domains.map((d) => (
                  <div
                    key={d.name}
                    className={`flex flex-wrap items-center gap-3 px-4 py-3 rounded-xl border ${
                      d.verified
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-[rgba(109,40,217,0.12)] bg-[#EDE9FE]/30'
                    }`}
                  >
                    <Globe
                      size={14}
                      className={d.verified ? 'text-emerald-600' : 'text-[#6D28D9]'}
                    />
                    <span className="font-mono text-sm font-semibold text-[#1E1B4B] flex-1">
                      {d.name}
                    </span>
                    {d.verified ? (
                      <span className="flex items-center gap-1 text-xs text-emerald-700 font-semibold bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200">
                        <ShieldCheck size={11} /> Verified
                      </span>
                    ) : d.verifying ? (
                      <span className="text-xs text-amber-600 font-semibold bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 animate-pulse">
                        Verifying…
                      </span>
                    ) : (
                      <button
                        onClick={() => verifyDomain(d.name)}
                        className="text-xs text-[#7C3AED] font-semibold bg-[#7C3AED]/10 hover:bg-[#7C3AED] hover:text-white px-2.5 py-1 rounded-full border border-[#7C3AED]/20 transition-colors"
                      >
                        Verify
                      </button>
                    )}
                    <button
                      onClick={() => removeDomain(d.name)}
                      className="text-[#6D28D9] hover:text-red-500 transition-colors ml-1"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
                {domains.length === 0 && (
                  <div className="text-center py-6 text-sm text-[#6D28D9] border border-dashed border-[rgba(109,40,217,0.12)] rounded-xl">
                    No domains added yet.
                  </div>
                )}
              </div>
            </div>

            {/* Sender Email */}
            <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <Send size={15} className="text-[#7C3AED]" />
                <h3 className="font-bold text-[#1E1B4B]">Sender Email</h3>
                <span className="ml-auto text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full font-semibold">
                  1 sender limit
                </span>
              </div>
              <p className="text-xs text-[#6D28D9] mb-5">
                Configure the single email address used for all outgoing WYN READY reports and
                notifications. Must use a verified domain.
              </p>
              <div className="flex flex-col gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#6D28D9] uppercase tracking-wider mb-1.5 block">
                    Sender Name
                  </label>
                  <input
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full bg-[#F5F3FF] border border-[rgba(109,40,217,0.12)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 text-[#1E1B4B]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6D28D9] uppercase tracking-wider mb-1.5 block">
                    Sender Email Address
                  </label>
                  <input
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className="w-full bg-[#F5F3FF] border border-[rgba(109,40,217,0.12)] rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 text-[#1E1B4B]"
                  />
                  {verifiedDomains.length > 0 ? (
                    <p className="text-xs text-[#6D28D9] mt-1.5">
                      Verified:{' '}
                      {verifiedDomains.map((d) => (
                        <span key={d.name} className="font-mono text-[#7C3AED]">
                          @{d.name}{' '}
                        </span>
                      ))}
                    </p>
                  ) : (
                    <p className="text-xs text-amber-600 mt-1.5">
                      ⚠️ Verify a domain first to enable sending.
                    </p>
                  )}
                </div>
                <div className="bg-[#EDE9FE]/40 rounded-xl p-4 border border-[rgba(109,40,217,0.12)]">
                  <p className="text-xs font-semibold text-[#1E1B4B] mb-1">Preview</p>
                  <p className="text-xs text-[#6D28D9] font-mono">
                    From: {senderName || '—'} &lt;{senderEmail || '—'}&gt;
                  </p>
                </div>
                <button
                  onClick={saveSender}
                  disabled={verifiedDomains.length === 0}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                    senderSaved
                      ? 'bg-emerald-600 text-white'
                      : verifiedDomains.length === 0
                      ? 'bg-[#EDE9FE] text-[#6D28D9] cursor-not-allowed border border-[rgba(109,40,217,0.12)]'
                      : 'bg-[#7C3AED] text-white hover:bg-[#7C3AED]/90'
                  }`}
                >
                  {senderSaved ? (
                    <>
                      <CheckCircle size={13} /> Saved!
                    </>
                  ) : (
                    <>
                      <Send size={13} /> Save Sender Configuration
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* DNS Records */}
            {domains.some((d) => !d.verified) && (
              <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle size={15} className="text-amber-500" />
                  <h3 className="font-semibold text-[#1E1B4B]">DNS Records Required</h3>
                </div>
                <p className="text-xs text-[#6D28D9] mb-3">
                  Add these records to your domain registrar, then click Verify above.
                </p>
                <div className="bg-[#EDE9FE]/50 rounded-xl p-4 font-mono text-xs space-y-2 border border-[rgba(109,40,217,0.12)]">
                  <div className="grid grid-cols-3 gap-2 text-[#6D28D9] font-semibold pb-1 border-b border-[rgba(109,40,217,0.12)]">
                    <span>TYPE</span>
                    <span>NAME</span>
                    <span>VALUE</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[#1E1B4B]">
                    <span>TXT</span>
                    <span>@</span>
                    <span className="truncate">v=spf1 include:wynready.io ~all</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[#1E1B4B]">
                    <span>CNAME</span>
                    <span>wr-mail</span>
                    <span className="truncate">mailtrack.wynready.io</span>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Profile */}
        {sTab === 'profile' && (
          <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-5">
              <UserCog size={15} className="text-[#7C3AED]" />
              <h3 className="font-bold text-[#1E1B4B]">College Profile</h3>
            </div>
            <div className="flex flex-col gap-4">
              {[
                ['College Name', 'MIT Pune — School of Engineering'],
                ['Admin Name', 'Dr. Ramesh Kumar'],
                ['Admin Email', 'admin@mitpune.edu.in'],
              
                ['City / State', 'Pune, Maharashtra'],
              ].map(([l, v]) => (
                <div key={l}>
                  <label className="text-xs font-semibold text-[#6D28D9] uppercase tracking-wider mb-1.5 block">
                    {l}
                  </label>
                  <input
                    defaultValue={v}
                    className="w-full bg-[#F5F3FF] border border-[rgba(109,40,217,0.12)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 text-[#1E1B4B]"
                  />
                </div>
              ))}
              <button className="bg-[#7C3AED] text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-[#7C3AED]/90 transition-colors mt-1">
                Save Profile
              </button>
            </div>
          </div>
        )}

        {/* Security */}
        {sTab === 'security' && (
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-5">
                <Lock size={15} className="text-[#7C3AED]" />
                <h3 className="font-bold text-[#1E1B4B]">Change Password</h3>
              </div>
              <div className="flex flex-col gap-3">
                {['Current Password', 'New Password', 'Confirm New Password'].map((l) => (
                  <div key={l}>
                    <label className="text-xs font-semibold text-[#6D28D9] uppercase tracking-wider mb-1.5 block">
                      {l}
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full bg-[#F5F3FF] border border-[rgba(109,40,217,0.12)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 text-[#1E1B4B]"
                    />
                  </div>
                ))}
                <button className="bg-[#7C3AED] text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-[#7C3AED]/90 transition-colors mt-1">
                  Update Password
                </button>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] p-5 sm:p-6">
              <h3 className="font-bold text-[#1E1B4B] mb-4">Two-Factor Authentication</h3>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#1E1B4B]">Authenticator App</p>
                  <p className="text-xs text-[#6D28D9] mt-0.5">
                    Use Google or Microsoft Authenticator
                  </p>
                </div>
                <Toggle checked={false} onChange={() => {}} />
              </div>
            </div>
          </div>
        )}

        {/* Appearance */}
        {sTab === 'appearance' && (
          <div className="bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-5">
              <Palette size={15} className="text-[#7C3AED]" />
              <h3 className="font-bold text-[#1E1B4B]">Appearance</h3>
            </div>
            <div className="flex flex-col gap-5">
              <div>
                <label className="text-xs font-semibold text-[#6D28D9] uppercase tracking-wider mb-3 block">
                  Theme
                </label>
                <div className="flex gap-3">
                  {['Light', 'Dark', 'System'].map((t) => (
                    <button
                      key={t}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-colors ${
                        t === 'Light'
                          ? 'border-[#7C3AED] text-[#7C3AED]'
                          : 'border-[rgba(109,40,217,0.12)] text-[#6D28D9] hover:border-[#7C3AED]/30'
                      }`}
                      style={t === 'Light' ? { background: 'rgba(124,58,237,0.07)' } : {}}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#6D28D9] uppercase tracking-wider mb-3 block">
                  Accent Color
                </label>
                <div className="flex gap-2 flex-wrap">
                  {['#7C3AED', '#2563EB', '#059669', '#DC2626', '#D97706'].map((c) => (
                    <button
                      key={c}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        c === '#7C3AED'
                          ? 'border-[#1E1B4B] scale-110'
                          : 'border-transparent hover:scale-105'
                      }`}
                      style={{ background: c }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsView;