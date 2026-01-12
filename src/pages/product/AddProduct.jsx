import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { productService } from '../../services';
import Header from '../../components/layout/Header';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import TabSwitch from '../../components/common/TabSwitch';

const AddProduct = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const productType = location.state?.type || 'product';

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    barcode: '',
    mrp: '',
    rate: '',
    wholesaleRate: '',
    purchaseRate: '',
    unit: '',
    type: productType,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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
      await productService.create(formData);
      navigate('/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header title="Product" showBack />

      <div className="page-content">
        <div className="mb-4">
          <p className="label mb-2">Select Type</p>
          <TabSwitch
            options={[
              { label: 'Product', value: 'product' },
              { label: 'Service', value: 'service' },
            ]}
            activeTab={formData.type}
            onChange={(value) => setFormData({ ...formData, type: value })}
          />
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          <Input
            label="Product Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Product Name"
            required
          />

          <Input
            label="Product Code"
            name="code"
            value={formData.code}
            onChange={handleChange}
            placeholder="Product Code"
          />

          <Input
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
          />

          {formData.type === 'product' && (
            <Input
              label="Barcode"
              name="barcode"
              value={formData.barcode}
              onChange={handleChange}
              placeholder="Barcode"
            />
          )}

          <Input
            label="MRP"
            type="number"
            step="0.01"
            name="mrp"
            value={formData.mrp}
            onChange={handleChange}
            placeholder="MRP"
          />

          <Input
            label="Rate"
            type="number"
            step="0.01"
            name="rate"
            value={formData.rate}
            onChange={handleChange}
            placeholder="Rate"
            required
          />

          <Input
            label="Whole Sale Rate"
            type="number"
            step="0.01"
            name="wholesaleRate"
            value={formData.wholesaleRate}
            onChange={handleChange}
            placeholder="Whole Sale Rate"
          />

          <Input
            label="Purchase Rate"
            type="number"
            step="0.01"
            name="purchaseRate"
            value={formData.purchaseRate}
            onChange={handleChange}
            placeholder="Purchase Rate"
          />

          <Input
            label="Unit"
            name="unit"
            value={formData.unit}
            onChange={handleChange}
            placeholder="Unit"
          />

          <div className="flex gap-3 mt-6">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() => navigate('/products')}
            >
              Cancel
            </Button>
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
