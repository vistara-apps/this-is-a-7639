import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Package, 
  Search, 
  Filter, 
  Clock, 
  Trash2,
  Edit3,
  AlertTriangle
} from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';

const PantryView = () => {
  const { state, dispatch } = useApp();
  const { pantryItems, expiringItems } = state;
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [editingItem, setEditingItem] = useState(null);

  const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Protein', 'Grains', 'Bakery', 'Other'];

  const filteredItems = pantryItems.filter(item => {
    const matchesSearch = item.itemName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const deleteItem = (itemId) => {
    dispatch({ type: 'DELETE_PANTRY_ITEM', payload: itemId });
  };

  const updateItem = (itemId, updates) => {
    dispatch({ type: 'UPDATE_PANTRY_ITEM', payload: { id: itemId, updates } });
    setEditingItem(null);
  };

  const getDaysUntilExpiry = (expiryDate) => {
    const now = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getExpiryStatus = (expiryDate) => {
    const days = getDaysUntilExpiry(expiryDate);
    if (days < 0) return { text: 'Expired', color: 'text-red-400' };
    if (days <= 1) return { text: 'Today', color: 'text-red-400' };
    if (days <= 3) return { text: `${days} days`, color: 'text-yellow-400' };
    return { text: `${days} days`, color: 'text-green-400' };
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <Card variant="glass" className="p-6">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center space-x-2">
          <Package className="w-6 h-6" />
          <span>My Pantry</span>
        </h2>
        
        {/* Search and Filter */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
            <Input
              placeholder="Search pantry items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center space-x-2 overflow-x-auto pb-2">
            <Filter className="text-white/70 w-5 h-5 flex-shrink-0" />
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilterCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  filterCategory === category
                    ? 'bg-accent text-white'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Expiring Items Alert */}
      {expiringItems.length > 0 && (
        <Card variant="glass" className="p-4 border-l-4 border-yellow-400">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" />
            <div>
              <h4 className="font-semibold text-white mb-1">Items Expiring Soon</h4>
              <p className="text-white/70 text-sm">
                {expiringItems.length} item(s) expiring within 3 days
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Pantry Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map(item => {
          const expiryStatus = getExpiryStatus(item.expiryDateEstimate);
          const isEditing = editingItem === item.pantryItemId;
          
          return (
            <Card key={item.pantryItemId} variant="glass" className="p-4">
              {isEditing ? (
                <EditItemForm 
                  item={item} 
                  onSave={(updates) => updateItem(item.pantryItemId, updates)}
                  onCancel={() => setEditingItem(null)}
                />
              ) : (
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">{item.itemName}</h3>
                      <p className="text-white/70 text-sm">{item.quantity} {item.unit}</p>
                      <span className="inline-block px-2 py-1 bg-white/10 rounded text-xs text-white/80 mt-1">
                        {item.category}
                      </span>
                    </div>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => setEditingItem(item.pantryItemId)}
                        className="p-1 text-white/70 hover:text-white hover:bg-white/10 rounded"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteItem(item.pantryItemId)}
                        className="p-1 text-white/70 hover:text-red-400 hover:bg-white/10 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1 text-white/70">
                      <Clock className="w-4 h-4" />
                      <span>Expires in</span>
                    </div>
                    <span className={`font-medium ${expiryStatus.color}`}>
                      {expiryStatus.text}
                    </span>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {filteredItems.length === 0 && (
        <Card variant="glass" className="p-8 text-center">
          <Package className="w-12 h-12 text-white/50 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No items found</h3>
          <p className="text-white/70">
            {searchTerm || filterCategory !== 'All' 
              ? 'Try adjusting your search or filter criteria'
              : 'Start by scanning a receipt or adding items manually'
            }
          </p>
        </Card>
      )}
    </div>
  );
};

const EditItemForm = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    itemName: item.itemName,
    quantity: item.quantity.toString(),
    unit: item.unit,
    category: item.category
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      quantity: parseFloat(formData.quantity)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Input
        value={formData.itemName}
        onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
        placeholder="Item name"
        className="text-sm"
      />
      <div className="grid grid-cols-2 gap-2">
        <Input
          type="number"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
          placeholder="Quantity"
          className="text-sm"
        />
        <Input
          value={formData.unit}
          onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
          placeholder="Unit"
          className="text-sm"
        />
      </div>
      <select
        value={formData.category}
        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        className="w-full px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent"
      >
        <option value="Fruits">Fruits</option>
        <option value="Vegetables">Vegetables</option>
        <option value="Dairy">Dairy</option>
        <option value="Protein">Protein</option>
        <option value="Grains">Grains</option>
        <option value="Bakery">Bakery</option>
        <option value="Other">Other</option>
      </select>
      <div className="flex space-x-2">
        <Button type="submit" variant="primary" size="sm" className="flex-1">
          Save
        </Button>
        <Button type="button" onClick={onCancel} variant="outline" size="sm" className="flex-1">
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default PantryView;