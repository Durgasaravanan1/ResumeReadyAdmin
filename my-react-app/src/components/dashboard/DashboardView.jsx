import React from 'react';
import {
  Users,
  FileText,
  TrendingUp,
  Eye,
  BadgeCheck,
  ChevronRight,
  UserPlus,
  Calendar,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import StatCard from '../common/StatCard';
import { activityData, pieData, funnelData, branchReadiness } from '../../data/chartData';
import { initialStudents } from '../../data/initialStudents';

const PURPLE = ['#7C3AED', '#C4B5FD'];

// Get recent students (last 5 - sorted by assignedDate or just take first 5)
const getRecentStudents = () => {
  // Sort by assignedDate (most recent first) and take first 5
  const sorted = [...initialStudents].sort((a, b) => {
    return new Date(b.assignedDate) - new Date(a.assignedDate);
  });
  return sorted.slice(0, 5);
};

// Helper to get avatar color based on name
const getAvatarColor = (name) => {
  const colors = ['#7C3AED', '#059669', '#3B82F6', '#D97706', '#DC2626', '#8B5CF6', '#EC4899', '#14B8A6'];
  const index = name.length % colors.length;
  return colors[index];
};

// Helper to get initials
const getInitials = (name) => {
  return name.charAt(0).toUpperCase();
};

const DashboardView = ({ onNavigate }) => {
  const recentStudents = getRecentStudents();

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <StatCard icon={Users} label="Total Students" value={initialStudents.length} sub="Batch 2026" color="#7C3AED" />
        <StatCard icon={FileText} label="Resumes Built" value={initialStudents.filter(s => s.readiness > 0).length} sub="100%" color="#059669" />
        <StatCard icon={TrendingUp} label="Avg Readiness" value={Math.round(initialStudents.reduce((acc, s) => acc + s.readiness, 0) / initialStudents.length)} sub="Score /100" color="#F59E0B" />
        <StatCard icon={Eye} label="Interviews Taken" value={initialStudents.reduce((acc, s) => acc + s.interviewAttempts, 0)} sub="70% enrolled" color="#3B82F6" />
        <StatCard icon={BadgeCheck} label="Interview Ready" value={initialStudents.filter(s => s.interviewStatus === 'Interview Ready').length} sub="13% of batch" color="#7C3AED" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Funnel */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[rgba(109,40,217,0.12)]">
          <h3 className="font-semibold text-[#1E1B4B] mb-0.5">Placement-Readiness Funnel</h3>
          <p className="text-xs text-[#6D28D9] mb-5">Batch of 2026 — drop-off by stage</p>
          <div className="flex flex-col gap-3.5">
            {funnelData.map((f) => (
              <div key={f.label} className="flex items-center gap-3">
                <span className="text-xs text-[#6D28D9] w-24 sm:w-28 shrink-0">{f.label}</span>
                <div className="flex-1 bg-[#EDE9FE] rounded-full h-2 overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-[#7C3AED]"
                    style={{ width: `${f.pct}%` }}
                  />
                </div>
                <span className="font-mono text-xs font-bold text-[#1E1B4B] w-7 text-right">
                  {f.value}
                </span>
                <span className="text-xs text-[#6D28D9] w-10 text-right">({f.pct}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Branch Readiness */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[rgba(109,40,217,0.12)]">
          <h3 className="font-semibold text-[#1E1B4B] mb-0.5">Avg Readiness by Branch</h3>
          <p className="text-xs text-[#6D28D9] mb-5">Score out of 100</p>
          <div className="flex flex-col gap-3.5">
            {branchReadiness.map((b) => (
              <div key={b.branch} className="flex items-center gap-3">
                <span className="text-xs text-[#6D28D9] w-20 sm:w-24 shrink-0">{b.branch}</span>
                <div className="flex-1 bg-[#EDE9FE] rounded-full h-2 overflow-hidden">
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${b.score}%`,
                      background: 'linear-gradient(90deg,#7C3AED,#A78BFA)',
                    }}
                  />
                </div>
                <span className="font-mono text-xs font-bold text-[#1E1B4B] w-6 text-right">
                  {b.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row - Activity Chart + Recent Students */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Activity Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 sm:p-6 border border-[rgba(109,40,217,0.12)]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-2">
            <div>
              <h3 className="font-semibold text-[#1E1B4B]">Student Activity</h3>
              <p className="text-xs text-[#6D28D9] mt-0.5">Active vs Suspended — 2026</p>
            </div>
            <span className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 font-semibold">
              <TrendingUp size={11} /> +24% this month
            </span>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={activityData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="wrg1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="wrg2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#DC2626" stopOpacity={0.14} />
                  <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(109,40,217,0.07)" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: '#6D28D9' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#6D28D9' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 10,
                  border: '1px solid #DDD6FE',
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="active"
                stroke="#7C3AED"
                strokeWidth={2}
                fill="url(#wrg1)"
                name="Active"
              />
              <Area
                type="monotone"
                dataKey="suspended"
                stroke="#DC2626"
                strokeWidth={2}
                fill="url(#wrg2)"
                name="Suspended"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Students Card */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[rgba(109,40,217,0.12)] flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-[#1E1B4B]">Recent Registrations</h3>
              <p className="text-xs text-[#6D28D9] mt-0.5">Latest students onboarded</p>
            </div>
            <button
              onClick={() => onNavigate && onNavigate('students')}
              className="flex items-center gap-1 text-xs font-semibold text-[#7C3AED] hover:text-[#6D28D9] transition-colors group"
            >
              View All
              <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="flex-1 flex flex-col gap-3">
            {recentStudents.map((student) => (
              <div
                key={student.id}
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#EDE9FE]/40 transition-colors cursor-pointer group"
                onClick={() => onNavigate && onNavigate('students')}
              >
                {/* Avatar */}
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0"
                  style={{ background: getAvatarColor(student.name) }}
                >
                  {getInitials(student.name)}
                </div>

                {/* Student Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-[#1E1B4B] text-sm truncate">
                      {student.name}
                    </p>
                    <span
                      className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                        student.status === 'active'
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                          : 'bg-red-50 text-red-600 border border-red-200'
                      }`}
                    >
                      {student.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#6D28D9]">
                    <span className="font-mono">{student.id}</span>
                    <span className="w-1 h-1 rounded-full bg-[#6D28D9]/30" />
                    <span>{student.college}</span>
                  </div>
                </div>

                {/* Time */}
                <div className="flex items-center gap-1 text-[10px] text-[#6D28D9]/70 shrink-0">
                  <Calendar size={10} />
                  {student.lastActive}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-3 pt-3 border-t border-[rgba(109,40,217,0.08)] flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-[#6D28D9]">
              <UserPlus size={12} />
              <span>
                <span className="font-semibold text-[#1E1B4B]">{recentStudents.length}</span> new this week
              </span>
            </div>
            <button
              onClick={() => onNavigate && onNavigate('students')}
              className="text-xs text-[#7C3AED] font-semibold hover:underline"
            >
              View all students →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;