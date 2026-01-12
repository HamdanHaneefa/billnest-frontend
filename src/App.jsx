import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './components/layout/MainLayout';

// Auth Pages
import Login from './pages/auth/Login';

// Dashboard
import Dashboard from './pages/dashboard/Dashboard';

// Client Pages
import ClientList from './pages/client/ClientList';
import AddClient from './pages/client/AddClient';
import EditClient from './pages/client/EditClient';

// Product Pages
import ProductList from './pages/product/ProductList';
import AddProduct from './pages/product/AddProduct';

// Invoice Pages
import InvoiceList from './pages/invoice/InvoiceList';
import CreateInvoice from './pages/invoice/CreateInvoice';
import InvoiceDetail from './pages/invoice/InvoiceDetail';

// Payment Pages
import PaymentList from './pages/payment/PaymentList';
import RecordPayment from './pages/payment/RecordPayment';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />

            {/* Client Routes */}
            <Route path="clients" element={<ClientList />} />
            <Route path="clients/create" element={<AddClient />} />
            <Route path="clients/:id" element={<EditClient />} />

            {/* Product Routes */}
            <Route path="products" element={<ProductList />} />
            <Route path="products/create" element={<AddProduct />} />

            {/* Invoice Routes */}
            <Route path="invoices" element={<InvoiceList />} />
            <Route path="invoices/create" element={<CreateInvoice />} />
            <Route path="invoices/:id" element={<InvoiceDetail />} />

            {/* Payment Routes */}
            <Route path="payments" element={<PaymentList />} />
            <Route path="payments/create" element={<RecordPayment />} />

            {/* Placeholder routes for other modules */}
            <Route path="estimates" element={<div className="p-4">Estimates - Coming Soon</div>} />
            <Route path="purchases" element={<div className="p-4">Purchases - Coming Soon</div>} />
            <Route path="sale-orders" element={<div className="p-4">Sale Orders - Coming Soon</div>} />
            <Route path="purchase-orders" element={<div className="p-4">Purchase Orders - Coming Soon</div>} />
            <Route path="delivery-notes" element={<div className="p-4">Delivery Notes - Coming Soon</div>} />
            <Route path="inventory" element={<div className="p-4">Inventory - Coming Soon</div>} />
            <Route path="sale-returns" element={<div className="p-4">Sale Returns - Coming Soon</div>} />
            <Route path="expenses" element={<div className="p-4">Expenses - Coming Soon</div>} />
            <Route path="reports" element={<div className="p-4">Reports - Coming Soon</div>} />
            <Route path="purchase-returns" element={<div className="p-4">Purchase Returns - Coming Soon</div>} />
            <Route path="agents" element={<div className="p-4">Agents - Coming Soon</div>} />
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
