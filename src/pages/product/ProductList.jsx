import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../../services';
import Header from '../../components/layout/Header';
import SearchBar from '../../components/common/SearchBar';
import TabSwitch from '../../components/common/TabSwitch';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { HiCube } from 'react-icons/hi';

const ProductList = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('product');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, [activeTab]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAll({ type: activeTab });
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to load products:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.code?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <Header title="Product" showBack />

      <div className="page-content">
        <SearchBar 
          value={searchQuery} 
          onChange={setSearchQuery} 
          placeholder="Search"
        />

        <div className="my-4">
          <TabSwitch
            options={[
              { label: 'Product', value: 'product' },
              { label: 'Service', value: 'service' },
            ]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : filteredProducts.length === 0 ? (
          <EmptyState
            icon={<HiCube />}
            title={`No ${activeTab === 'product' ? 'Products' : 'Services'} to show`}
            description={`Tap on + to create new ${activeTab}`}
            action={
              <Button onClick={() => navigate('/products/create', { state: { type: activeTab } })}>
                + Add {activeTab === 'product' ? 'Product' : 'Service'}
              </Button>
            }
          />
        ) : (
          <div className="space-y-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => navigate(`/products/${product.id}`)}
                className="card p-4 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">{product.name}</h3>
                    {product.code && (
                      <p className="text-sm text-gray-500">Code: {product.code}</p>
                    )}
                    {product.description && (
                      <p className="text-sm text-gray-600 mt-1">{product.description}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-secondary">${product.rate}</p>
                    {product.unit && (
                      <p className="text-xs text-gray-500">per {product.unit}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => navigate('/products/create', { state: { type: activeTab } })}
        className="fixed bottom-20 right-4 w-14 h-14 bg-secondary text-white rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-secondary/90 transition-colors"
      >
        +
      </button>
    </div>
  );
};

export default ProductList;
