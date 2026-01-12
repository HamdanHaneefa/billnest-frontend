import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { invoiceService } from '../../services';
import Header from '../../components/layout/Header';
import SearchBar from '../../components/common/SearchBar';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { HiDocumentText } from 'react-icons/hi';

const InvoiceList = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    try {
      setLoading(true);
      const response = await invoiceService.getAll();
      setInvoices(response.data);
    } catch (error) {
      console.error('Failed to load invoices:', error);
      setInvoices([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredInvoices = invoices.filter((invoice) =>
    invoice.invoiceNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    invoice.clientName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div>
      <Header 
        title="Invoice" 
        showBack 
        actions={
          <button className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </button>
        }
      />

      <div className="page-content">
        <SearchBar 
          value={searchQuery} 
          onChange={setSearchQuery} 
          placeholder="Search"
        />

        <div className="mt-4">
          {loading ? (
            <LoadingSpinner />
          ) : filteredInvoices.length === 0 ? (
            <EmptyState
              icon={<HiDocumentText />}
              title="No Invoices to show"
              description="Tap on + to create new invoice"
              action={
                <Button onClick={() => navigate('/invoices/create')}>
                  + Create Invoice
                </Button>
              }
            />
          ) : (
            <div className="space-y-3">
              {filteredInvoices.map((invoice) => (
                <div
                  key={invoice.id}
                  onClick={() => navigate(`/invoices/${invoice.id}`)}
                  className="card p-4 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-800">{invoice.invoiceNumber}</h3>
                      <p className="text-sm text-gray-600">{invoice.clientName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-secondary">${invoice.total?.toFixed(2)}</p>
                      <span className={`text-xs px-2 py-1 rounded ${
                        invoice.status === 'paid' 
                          ? 'bg-green-100 text-green-700' 
                          : invoice.status === 'partial'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {invoice.status || 'unpaid'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">
                    Date: {formatDate(invoice.date)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => navigate('/invoices/create')}
        className="fixed bottom-20 right-4 w-14 h-14 bg-secondary text-white rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-secondary/90 transition-colors"
      >
        +
      </button>
    </div>
  );
};

export default InvoiceList;
