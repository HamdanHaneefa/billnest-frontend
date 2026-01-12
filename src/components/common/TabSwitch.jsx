const TabSwitch = ({ options, activeTab, onChange }) => {
  return (
    <div className="flex border-b border-gray-300 mb-4">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`flex-1 py-3 text-center font-medium transition-colors ${
            activeTab === option.value
              ? 'text-white bg-primary border-b-2 border-secondary'
              : 'text-gray-600 bg-gray-100 hover:bg-gray-200'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default TabSwitch;
