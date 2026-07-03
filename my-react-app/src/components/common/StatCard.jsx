import React from 'react';

const StatCard = ({ icon: Icon, label, value, sub, color }) => {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[rgba(109,40,217,0.12)] flex flex-col gap-3 hover:shadow-md hover:shadow-purple-100/60 transition-shadow">
      <div className="flex items-start justify-between">
        <div
          className="rounded-xl p-2.5"
          style={{ backgroundColor: color + '18' }}
        >
          <Icon size={17} style={{ color }} />
        </div>
        <span className="text-xs font-mono text-[#6D28D9] bg-[#EDE9FE] px-2 py-0.5 rounded-lg">
          {sub}
        </span>
      </div>
      <div>
        <p className="text-xl sm:text-2xl font-bold text-[#1E1B4B]">{value}</p>
        <p className="text-xs text-[#6D28D9] mt-0.5">{label}</p>
      </div>
    </div>
  );
};

export default StatCard;