import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { invoiceService } from '../../services';
import Header from '../../components/layout/Header';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const InvoiceDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInvoice();
  }, [id]);

  const loadInvoice = async () => {
    try {
      const response = await invoiceService.getById(id);
      setInvoice(response.data);
    } catch (error) {
      console.error('Failed to load invoice:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!invoice) {
    return (
      <div>
        <Header title="Invoice Detail" showBack />
        <div className="page-content">
          <p className="text-center text-gray-500 mt-8">Invoice not found</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header 
        title="Invoice Detail" 
        showBack 
        actions={
          <div className="flex gap-2">
            <button className="text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </button>
            <button className="text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
            </button>
          </div>
        }
      />

      <div className="page-content">
        <Card className="mb-4">
          <div className="text-center mb-4 pb-4 border-b">
            <h2 className="text-2xl font-bold text-primary">INVOICE</h2>
            <p className="text-gray-600">{invoice.invoiceNumber}</p>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">Bill To:</p>
              <p className="font-semibold text-gray-800">{invoice.clientName}</p>
              {invoice.clientEmail && <p className="text-sm text-gray-600">{invoice.clientEmail}</p>}
              {invoice.clientPhone && <p className="text-sm text-gray-600">{invoice.clientPhone}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Invoice Date:</p>
                <p className="font-medium">{formatDate(invoice.date)}</p>
              </div>
              <div>
                <p className="text-gray-500">Due Date:</p>
                <p className="font-medium">{formatDate(invoice.dueDate)}</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="mb-4">
          <h3 className="font-semibold mb-3">Items</h3>
          <div className="space-y-3">
            {invoice.items?.map((item, index) => (
              <div key={index} className="pb-3 border-b last:border-0">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-gray-800">{item.productName}</span>
                  <span className="font-semibold">${item.amount?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{item.quantity} × ${item.rate?.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="mb-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium">${invoice.subtotal?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax:</span>
              <span className="font-medium">${invoice.tax?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t pt-2">
              <span>Total:</span>
              <span className="text-secondary">${invoice.total?.toFixed(2)}</span>
            </div>
            {invoice.amountPaid > 0 && (
              <>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Amount Paid:</span>
                  <span>-${invoice.amountPaid?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-danger">
                  <span>Balance Due:</span>
                  <span>${(invoice.total - invoice.amountPaid)?.toFixed(2)}</span>
                </div>
              </>
            )}
          </div>
        </Card>

        {invoice.notes && (
          <Card className="mb-4">
            <h3 className="font-semibold mb-2">Notes</h3>
            <p className="text-sm text-gray-600">{invoice.notes}</p>
          </Card>
        )}

        <div className="flex gap-3">
          <Button variant="secondary" fullWidth onClick={() => navigate(`/invoices/${id}/edit`)}>
            Edit
          </Button>
          <Button fullWidth onClick={() => navigate(`/payments/create`, { state: { invoiceId: id } })}>
            Record Payment
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InvoiceDetail;
