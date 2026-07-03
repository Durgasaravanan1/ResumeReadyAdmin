import React from 'react';

const ScoreChip = ({ value }) => {
  const getStyles = () => {
    if (value >= 75) {
      return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    }
    if (value >= 50) {
      return 'text-amber-700 bg-amber-50 border-amber-200';
    }
    if (value > 0) {
      return 'text-red-600 bg-red-50 border-red-200';
    }
    return 'text-gray-400 bg-gray-50 border-gray-200';
  };

  return (
    <span
      className={`inline-block font-mono text-xs font-bold px-2 py-0.5 rounded-lg border ${getStyles()}`}
    >
      {value > 0 ? value : '—'}
    </span>
  );
};

export default ScoreChip;