import React from 'react';

const Toggle = ({ checked, onChange }) => {
  return (
    <button
      onClick={onChange}
      style={{ width: 40, height: 22 }}
      className={`relative inline-flex rounded-full transition-colors duration-200 shrink-0 ${
        checked ? 'bg-[#7C3AED]' : 'bg-gray-200'
      }`}
    >
      <span
        className={`inline-block w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 mt-[3px] ${
          checked ? 'translate-x-[20px]' : 'translate-x-[3px]'
        }`}
      />
    </button>
  );
};

export default Toggle;