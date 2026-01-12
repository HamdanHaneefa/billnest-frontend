import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { clientService } from '../../services';
import Header from '../../components/layout/Header';
import SearchBar from '../../components/common/SearchBar';
import TabSwitch from '../../components/common/TabSwitch';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { HiDocumentText, HiPhone, HiMail } from 'react-icons/hi';

const ClientList = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('client');
  const [searchQuery, setSearchQuery] = useState('');
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClients();
  }, [activeTab]);

  const loadClients = async () => {
    try {
      setLoading(true);
      const response = await clientService.getAll({ type: activeTab });
      setClients(response.data);
    } catch (error) {
      console.error('Failed to load clients:', error);
      setClients([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredClients = clients.filter((client) =>
    client.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.phone?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <Header 
        title="Client" 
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

        <div className="my-4">
          <TabSwitch
            options={[
              { label: 'Client', value: 'client' },
              { label: 'Supplier', value: 'supplier' },
            ]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : filteredClients.length === 0 ? (
          <EmptyState
            icon={<HiDocumentText />}
            title={`No ${activeTab === 'client' ? 'Clients' : 'Suppliers'} to show`}
            description={`Tap on + to create new ${activeTab}`}
            action={
              <Button onClick={() => navigate('/clients/create', { state: { type: activeTab } })}>
                + Add {activeTab === 'client' ? 'Client' : 'Supplier'}
              </Button>
            }
          />
        ) : (
          <div className="space-y-3">
            {filteredClients.map((client) => (
              <div
                key={client.id}
                onClick={() => navigate(`/clients/${client.id}`)}
                className="card p-4 cursor-pointer hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold text-gray-800 mb-1">{client.name}</h3>
                {client.phone && (
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <HiPhone className="inline" /> {client.phone}
                  </p>
                )}
                {client.email && (
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <HiMail className="inline" /> {client.email}
                  </p>
                )}
                {client.address && (
                  <p className="text-sm text-gray-500 mt-1">{client.address}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => navigate('/clients/create', { state: { type: activeTab } })}
        className="fixed bottom-20 right-4 w-14 h-14 bg-secondary text-white rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-secondary/90 transition-colors"
      >
        +
      </button>
    </div>
  );
};

export default ClientList;
