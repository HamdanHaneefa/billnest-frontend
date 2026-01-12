const EmptyState = ({ icon, title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      {icon && (
        <div className="text-6xl mb-4 text-gray-300">
          {typeof icon === 'string' ? icon : <span className="text-6xl">{icon}</span>}
        </div>
      )}
      <h3 className="text-lg font-medium text-gray-600 mb-2">{title}</h3>
      {description && <p className="text-sm text-gray-500 text-center mb-4">{description}</p>}
      {action && action}
    </div>
  );
};

export default EmptyState;
