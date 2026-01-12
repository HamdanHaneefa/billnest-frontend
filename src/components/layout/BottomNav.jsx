import { NavLink } from 'react-router-dom';
import { HiHome, HiDocumentText, HiUsers, HiCube, HiCreditCard } from 'react-icons/hi';

const BottomNav = () => {
  const navItems = [
    { to: '/dashboard', label: 'Home', icon: HiHome },
    { to: '/invoices', label: 'Invoice', icon: HiDocumentText },
    { to: '/clients', label: 'Client', icon: HiUsers },
    { to: '/products', label: 'Product', icon: HiCube },
    { to: '/payments', label: 'Payment', icon: HiCreditCard },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                isActive
                  ? 'text-secondary font-medium'
                  : 'text-gray-500 hover:text-gray-700'
              }`
            }
          >
            <item.icon className="text-2xl mb-1" />
            <span className="text-xs">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
