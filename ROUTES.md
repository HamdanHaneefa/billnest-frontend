# BillNest - Application Routes

## Public Routes

### Authentication
- `/login` - Login page

## Protected Routes

### Dashboard
- `/` - Redirects to `/dashboard`
- `/dashboard` - Main dashboard with financial summary

### Client Management
- `/clients` - List all clients/suppliers with search
- `/clients/create` - Add new client or supplier
- `/clients/:id` - Edit existing client

### Product Management
- `/products` - List all products/services with search
- `/products/create` - Add new product or service

### Invoice Management
- `/invoices` - List all invoices with search
- `/invoices/create` - Create new invoice
- `/invoices/:id` - View invoice details

### Payment Management
- `/payments` - List all payments with search
- `/payments/create` - Record new payment

### Placeholder Routes (Coming Soon)
- `/estimates` - Estimates module
- `/purchases` - Purchases module
- `/sale-orders` - Sale Orders module
- `/purchase-orders` - Purchase Orders module
- `/delivery-notes` - Delivery Notes module
- `/inventory` - Inventory management
- `/sale-returns` - Sale Returns module
- `/expenses` - Expenses tracking
- `/reports` - Reports and analytics
- `/purchase-returns` - Purchase Returns module
- `/agents` - Agents management

## Route Parameters

### Dynamic Routes
- `:id` - Entity ID parameter (client, product, invoice, payment)

### Query Parameters (optional)
- `?type=client` or `?type=supplier` - Filter clients
- `?type=product` or `?type=service` - Filter products
- `?status=paid,unpaid,partial` - Filter invoices by status

## Navigation State

Some routes accept state via React Router:

### Navigate with State
```jsx
navigate('/clients/create', { state: { type: 'supplier' } });
navigate('/payments/create', { state: { invoiceId: '123' } });
```

### Access State in Component
```jsx
import { useLocation } from 'react-router-dom';

const location = useLocation();
const type = location.state?.type;
const invoiceId = location.state?.invoiceId;
```

## Protected Routes Behavior

- All routes under `/` (except `/login`) require authentication
- Unauthenticated users are redirected to `/login`
- After login, users are redirected to `/dashboard`
- 401 responses automatically redirect to `/login`

## Navigation Methods

### Bottom Navigation (Mobile)
Visible on all pages except login:
- Home (Dashboard)
- Invoice
- Client
- Product
- Payment

### Header Navigation
- Back button (navigates to previous page)
- Action buttons (context-specific)

### Programmatic Navigation
```jsx
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();

// Navigate forward
navigate('/clients');

// Navigate backward
navigate(-1);

// Navigate with state
navigate('/path', { state: { key: 'value' } });

// Replace current entry
navigate('/path', { replace: true });
```

## 404 Handling

Any undefined route redirects to `/dashboard`
