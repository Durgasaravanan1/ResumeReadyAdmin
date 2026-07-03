import React from 'react';

const InterviewBadge = ({ status }) => {
  const map = {
    'Interview Ready': 'bg-purple-50 text-purple-700 border-purple-200',
    'Resume Built': 'bg-blue-50 text-blue-700 border-blue-200',
    'Interviewing': 'bg-amber-50 text-amber-700 border-amber-200',
    'Onboarded': 'bg-gray-100 text-gray-500 border-gray-200',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${map[status] || map['Onboarded']}`}
    >
      {status}
    </span>
  );
};

export default InterviewBadge;