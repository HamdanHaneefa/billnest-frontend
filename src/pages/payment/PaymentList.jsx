import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { paymentService } from '../../services';
import Header from '../../components/layout/Header';
import SearchBar from '../../components/common/SearchBar';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { HiCash } from 'react-icons/hi';

const PaymentList = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      setLoading(true);
      const response = await paymentService.getAll();
      setPayments(response.data);
    } catch (error) {
      console.error('Failed to load payments:', error);
      setPayments([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredPayments = payments.filter((payment) =>
    payment.invoiceNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    payment.clientName?.toLowerCase().includes(searchQuery.toLowerCase())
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
      <Header title="Payment" showBack />

      <div className="page-content">
        <SearchBar 
          value={searchQuery} 
          onChange={setSearchQuery} 
          placeholder="Search"
        />

        <div className="mt-4">
          {loading ? (
            <LoadingSpinner />
          ) : filteredPayments.length === 0 ? (
            <EmptyState
              icon={<HiCash />}
              title="No Payments to show"
              description="Tap on + to record new payment"
              action={
                <Button onClick={() => navigate('/payments/create')}>
                  + Record Payment
                </Button>
              }
            />
          ) : (
            <div className="space-y-3">
              {filteredPayments.map((payment) => (
                <div
                  key={payment.id}
                  onClick={() => navigate(`/payments/${payment.id}`)}
                  className="card p-4 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-800">{payment.invoiceNumber}</h3>
                      <p className="text-sm text-gray-600">{payment.clientName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">${payment.amount?.toFixed(2)}</p>
                      <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">
                        {payment.paymentMethod || 'cash'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">
                    Date: {formatDate(payment.date)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => navigate('/payments/create')}
        className="fixed bottom-20 right-4 w-14 h-14 bg-secondary text-white rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-secondary/90 transition-colors"
      >
        +
      </button>
    </div>
  );
};

export default PaymentList;
