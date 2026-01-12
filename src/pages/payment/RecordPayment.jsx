import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { paymentService, invoiceService } from '../../services';
import Header from '../../components/layout/Header';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

const RecordPayment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const preSelectedInvoiceId = location.state?.invoiceId;

  const [invoices, setInvoices] = useState([]);
  const [formData, setFormData] = useState({
    invoiceId: preSelectedInvoiceId || '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'cash',
    reference: '',
    notes: '',
  });
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadInvoices();
  }, []);

  useEffect(() => {
    if (formData.invoiceId) {
      const invoice = invoices.find(inv => inv.id === formData.invoiceId);
      setSelectedInvoice(invoice);
      if (invoice) {
        const balance = invoice.total - (invoice.amountPaid || 0);
        setFormData(prev => ({ ...prev, amount: balance }));
      }
    }
  }, [formData.invoiceId, invoices]);

  const loadInvoices = async () => {
    try {
      const response = await invoiceService.getAll({ status: 'unpaid,partial' });
      setInvoices(response.data);
    } catch (error) {
      console.error('Failed to load invoices:', error);
      setInvoices([]);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await paymentService.create(formData);
      navigate('/payments');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to record payment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header title="Record Payment" showBack />

      <div className="page-content">
        <form onSubmit={handleSubmit}>
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          <Select
            label="Invoice"
            name="invoiceId"
            value={formData.invoiceId}
            onChange={handleChange}
            options={invoices.map(inv => ({
              value: inv.id,
              label: `${inv.invoiceNumber} - ${inv.clientName} ($${(inv.total - (inv.amountPaid || 0)).toFixed(2)} due)`
            }))}
            required
            placeholder="Select Invoice"
          />

          {selectedInvoice && (
            <Card className="mb-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Invoice Total:</span>
                  <span className="font-medium">${selectedInvoice.total?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount Paid:</span>
                  <span className="font-medium">${(selectedInvoice.amountPaid || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-danger border-t pt-2">
                  <span>Balance Due:</span>
                  <span>${(selectedInvoice.total - (selectedInvoice.amountPaid || 0)).toFixed(2)}</span>
                </div>
              </div>
            </Card>
          )}

          <Input
            label="Amount"
            type="number"
            step="0.01"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="0.00"
            required
          />

          <Input
            label="Payment Date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <Select
            label="Payment Method"
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            options={[
              { value: 'cash', label: 'Cash' },
              { value: 'card', label: 'Credit/Debit Card' },
              { value: 'bank_transfer', label: 'Bank Transfer' },
              { value: 'check', label: 'Check' },
              { value: 'other', label: 'Other' },
            ]}
            required
          />

          <Input
            label="Reference Number"
            name="reference"
            value={formData.reference}
            onChange={handleChange}
            placeholder="Check number, transaction ID, etc."
          />

          <Input
            label="Notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Additional notes..."
          />

          <div className="flex gap-3 mt-6">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() => navigate('/payments')}
            >
              Cancel
            </Button>
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Recording...' : 'Record Payment'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecordPayment;
