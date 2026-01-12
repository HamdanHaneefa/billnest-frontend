import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { dashboardService } from '../../services';
import Header from '../../components/layout/Header';
import Card from '../../components/common/Card';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { 
  HiDocumentText, HiClipboardList, HiCreditCard, HiUsers, 
  HiCube, HiCash, HiShoppingCart, HiClipboard, HiTruck, 
  HiChartBar, HiRefresh, HiUser 
} from 'react-icons/hi';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSummary();
  }, []);

  const loadSummary = async () => {
    try {
      const response = await dashboardService.getSummary();
      setSummary(response.data);
    } catch (error) {
      console.error('Failed to load summary:', error);
      // Use mock data for demo
      setSummary({
        monthlySales: 0,
        monthlyPurchase: 0,
        received: 0,
        paid: 0,
        outstandingBalance: 0,
        outstandingPayment: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const quickActions = [
    { title: 'New Invoice', icon: HiDocumentText, color: 'bg-blue-50', onClick: () => navigate('/invoices/create') },
    { title: 'New Estimate', icon: HiClipboardList, color: 'bg-purple-50', onClick: () => navigate('/estimates/create') },
    { title: 'New Payment', icon: HiCreditCard, color: 'bg-green-50', onClick: () => navigate('/payments/create') },
  ];

  const modules = [
    { title: 'Invoice', icon: HiDocumentText, path: '/invoices' },
    { title: 'Estimate', icon: HiClipboardList, path: '/estimates' },
    { title: 'Client', icon: HiUsers, path: '/clients' },
    { title: 'Product', icon: HiCube, path: '/products' },
    { title: 'Payment', icon: HiCash, path: '/payments' },
    { title: 'Purchase', icon: HiShoppingCart, path: '/purchases' },
    { title: 'Sale Order', icon: HiClipboard, path: '/sale-orders' },
    { title: 'Purchase Order', icon: HiClipboard, path: '/purchase-orders' },
    { title: 'Delivery Note', icon: HiTruck, path: '/delivery-notes' },
    { title: 'Inventory', icon: HiChartBar, path: '/inventory' },
    { title: 'Sale Return', icon: HiRefresh, path: '/sale-returns' },
    { title: 'Expense', icon: HiCreditCard, path: '/expenses' },
    { title: 'Reports', icon: HiChartBar, path: '/reports' },
    { title: 'Purchase Return', icon: HiRefresh, path: '/purchase-returns' },
    { title: 'Agent', icon: HiUser, path: '/agents' },
  ];

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div>
      <Header 
        title="BillNest" 
        actions={
          <div className="flex items-center gap-3">
            <button className="text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
            <button className="text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <button onClick={handleLogout} className="text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        }
      />

      <div className="page-content">
        {/* Subscription Notice */}
        <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white p-4 rounded-lg mb-4 flex items-center justify-between">
          <div>
            <p className="font-medium">Subscription / Trial Version has expired</p>
          </div>
          <button className="bg-white text-orange-600 px-4 py-2 rounded-lg font-medium text-sm">
            Upgrade Now
          </button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {quickActions.map((action, index) => (
            <Card 
              key={index} 
              className={`${action.color} text-center cursor-pointer hover:shadow-md transition-shadow`}
              onClick={action.onClick}
            >
              <action.icon className="text-3xl mb-2 mx-auto text-primary" />
              <p className="text-xs font-medium text-gray-700">{action.title}</p>
            </Card>
          ))}
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {modules.map((module, index) => (
            <Card 
              key={index}
              className="text-center cursor-pointer hover:shadow-md transition-shadow p-3"
              onClick={() => navigate(module.path)}
            >
              <module.icon className="text-3xl mb-2 mx-auto text-secondary" />
              <p className="text-xs font-medium text-gray-700">{module.title}</p>
            </Card>
          ))}
        </div>

        {/* Financial Summary */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">Financial Summary</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <p className="text-sm text-gray-600 mb-1">Sales</p>
              <p className="text-xs text-gray-500">Monthly</p>
              <p className="text-2xl font-bold text-orange-500">$ {summary?.monthlySales?.toFixed(2) || '0.00'}</p>
            </Card>

            <Card>
              <p className="text-sm text-gray-600 mb-1">Purchase</p>
              <p className="text-xs text-gray-500">Monthly</p>
              <p className="text-2xl font-bold text-orange-500">$ {summary?.monthlyPurchase?.toFixed(2) || '0.00'}</p>
            </Card>

            <Card>
              <p className="text-sm text-gray-600 mb-1">Received</p>
              <p className="text-xs text-gray-500">Monthly</p>
              <p className="text-2xl font-bold text-green-500">$ {summary?.received?.toFixed(2) || '0.00'}</p>
            </Card>

            <Card>
              <p className="text-sm text-gray-600 mb-1">Paid</p>
              <p className="text-xs text-gray-500">Monthly</p>
              <p className="text-2xl font-bold text-red-500">$ {summary?.paid?.toFixed(2) || '0.00'}</p>
            </Card>

            <Card>
              <p className="text-sm text-gray-600 mb-1">Outstanding Balance</p>
              <p className="text-xs text-gray-500">Monthly</p>
              <p className="text-2xl font-bold text-green-500">$ {summary?.outstandingBalance?.toFixed(2) || '0.00'}</p>
            </Card>

            <Card>
              <p className="text-sm text-gray-600 mb-1">Outstanding Payment</p>
              <p className="text-xs text-gray-500">Monthly</p>
              <p className="text-2xl font-bold text-red-500">$ {summary?.outstandingPayment?.toFixed(2) || '0.00'}</p>
            </Card>
          </div>

          <Card>
            <p className="text-sm text-gray-600 mb-1">Expense</p>
            <p className="text-xs text-gray-500">Monthly</p>
            <p className="text-2xl font-bold text-gray-800">$ 0.00</p>
          </Card>

          <Card>
            <p className="text-sm text-gray-600 mb-1">Order Statistics</p>
            <p className="text-xs text-gray-500">Monthly</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
