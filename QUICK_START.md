# Quick Start Guide - BillNest Frontend

## 🚀 Getting Started in 3 Steps

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Configure API URL**
   ```bash
   cp .env.example .env
   # Edit .env and set your API base URL
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open: http://localhost:5173

## 📂 Key Files to Know

### Core Configuration
- `src/App.jsx` - Main app component with all routes
- `src/main.jsx` - App entry point
- `src/index.css` - Global styles and Tailwind config
- `tailwind.config.js` - Tailwind theme customization
- `.env` - Environment variables (API URL)

### Services (API Integration)
- `src/services/api.js` - Axios instance with interceptors
- `src/services/index.js` - All API service methods

### Context
- `src/context/AuthContext.jsx` - Authentication state management

### Common Components (`src/components/common/`)
All reusable UI components. Import and use anywhere:
```jsx
import Button from '../components/common/Button';
import Input from '../components/common/Input';
```

## 🎨 Using Components

### Button
```jsx
<Button variant="primary" fullWidth onClick={handleClick}>
  Click Me
</Button>
```
Variants: `primary`, `secondary`, `danger`

### Input
```jsx
<Input
  label="Email"
  type="email"
  name="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
  error={errorMessage}
/>
```

### Select
```jsx
<Select
  label="Client"
  name="clientId"
  value={clientId}
  onChange={handleChange}
  options={[
    { value: '1', label: 'John Doe' },
    { value: '2', label: 'Jane Smith' }
  ]}
  required
/>
```

### Card
```jsx
<Card className="p-4">
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>
```

### Modal
```jsx
<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Modal Title">
  <p>Modal content</p>
</Modal>
```

### SearchBar
```jsx
<SearchBar 
  value={searchQuery}
  onChange={setSearchQuery}
  placeholder="Search..."
/>
```

### TabSwitch
```jsx
<TabSwitch
  options={[
    { label: 'Tab 1', value: 'tab1' },
    { label: 'Tab 2', value: 'tab2' }
  ]}
  activeTab={activeTab}
  onChange={setActiveTab}
/>
```

## 🔌 API Service Usage

### Authentication
```jsx
import { authService } from '../services';

// Login
const result = await authService.login({ email, password });

// Get current user
const user = await authService.getCurrentUser();
```

### Dashboard
```jsx
import { dashboardService } from '../services';

const summary = await dashboardService.getSummary();
```

### Clients
```jsx
import { clientService } from '../services';

// Get all clients
const clients = await clientService.getAll({ type: 'client' });

// Get one client
const client = await clientService.getById(id);

// Create client
await clientService.create({ name, email, phone, address });

// Update client
await clientService.update(id, { name, email });

// Delete client
await clientService.delete(id);
```

### Products
```jsx
import { productService } from '../services';

// Similar to clientService
const products = await productService.getAll();
await productService.create(productData);
```

### Invoices
```jsx
import { invoiceService } from '../services';

// Get all invoices
const invoices = await invoiceService.getAll();

// Create invoice with items
await invoiceService.create({
  clientId: '1',
  invoiceNumber: 'INV-001',
  items: [
    { productId: '1', quantity: 2, rate: 50, amount: 100 }
  ],
  subtotal: 100,
  tax: 10,
  total: 110
});
```

### Payments
```jsx
import { paymentService } from '../services';

// Record payment
await paymentService.create({
  invoiceId: '1',
  amount: 100,
  paymentMethod: 'cash',
  date: '2026-01-12'
});
```

## 🔐 Authentication Flow

### Using Auth Context
```jsx
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, login, logout, isAuthenticated, loading } = useAuth();

  const handleLogin = async () => {
    const result = await login({ email, password });
    if (result.success) {
      // Redirect to dashboard
    } else {
      // Show error: result.error
    }
  };

  return (
    <div>
      {isAuthenticated ? (
        <p>Welcome, {user?.name}</p>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  );
}
```

## 🎨 Custom Colors

Use Tailwind utility classes with custom colors:
```jsx
<div className="bg-primary text-white">Primary</div>
<div className="bg-secondary text-white">Secondary</div>
<div className="bg-danger text-white">Danger</div>
<div className="bg-success text-white">Success</div>
<div className="bg-warning text-white">Warning</div>
```

## 🧭 Navigation

### Programmatic Navigation
```jsx
import { useNavigate } from 'react-router-dom';

function MyComponent() {
  const navigate = useNavigate();

  const goToInvoices = () => {
    navigate('/invoices');
  };

  const goBack = () => {
    navigate(-1);
  };

  return <button onClick={goToInvoices}>View Invoices</button>;
}
```

### Navigation with State
```jsx
navigate('/clients/create', { state: { type: 'supplier' } });

// In the target component:
import { useLocation } from 'react-router-dom';

const location = useLocation();
const type = location.state?.type; // 'supplier'
```

## 🔄 Common Patterns

### Fetching Data on Mount
```jsx
import { useState, useEffect } from 'react';
import { clientService } from '../services';

function ClientList() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const response = await clientService.getAll();
      setClients(response.data);
    } catch (error) {
      console.error('Failed to load clients:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return <div>{/* Render clients */}</div>;
}
```

### Form Handling
```jsx
const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: ''
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await clientService.create(formData);
    navigate('/clients');
  } catch (error) {
    setError(error.response?.data?.message);
  }
};

return (
  <form onSubmit={handleSubmit}>
    <Input
      name="name"
      value={formData.name}
      onChange={handleChange}
      required
    />
  </form>
);
```

## 📱 Layout Components

### Using Header
```jsx
import Header from '../components/layout/Header';

<Header 
  title="Page Title"
  showBack={true}
  actions={
    <button className="text-white">Action</button>
  }
/>
```

### Page Structure
```jsx
function MyPage() {
  return (
    <div>
      <Header title="My Page" showBack />
      <div className="page-content">
        {/* Your content */}
      </div>
    </div>
  );
}
```

## 🐛 Debugging Tips

1. **Check Browser Console** - All API errors are logged
2. **Check Network Tab** - See actual API requests/responses
3. **Verify .env File** - Ensure VITE_API_BASE_URL is correct
4. **Check Auth Token** - Look in localStorage for 'authToken'
5. **Use React DevTools** - Inspect component state

## 📦 Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
# Output in dist/
```

### Preview Build
```bash
npm run preview
```

### Deploy
Upload the `dist/` folder to your web server or use platforms like:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Firebase Hosting

## 🎯 Common Tasks

### Add a New Page
1. Create component in `src/pages/[module]/`
2. Add route in `src/App.jsx`
3. Add navigation link if needed

### Add a New API Endpoint
1. Add method to appropriate service in `src/services/index.js`
2. Use in component with try/catch

### Style a Component
Use Tailwind utility classes:
```jsx
<div className="p-4 bg-white rounded-lg shadow-md">
  <h2 className="text-xl font-bold text-gray-800">Title</h2>
  <p className="text-sm text-gray-600">Description</p>
</div>
```

## 📚 Resources

- React Docs: https://react.dev
- React Router: https://reactrouter.com
- Tailwind CSS: https://tailwindcss.com
- Axios: https://axios-http.com

## 🎉 You're Ready!

Start by exploring the dashboard at `/dashboard` and then dive into the code!
