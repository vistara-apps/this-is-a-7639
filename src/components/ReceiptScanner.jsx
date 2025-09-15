import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Camera, Upload, Plus, Loader2 } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import Alert from './ui/Alert';

const ReceiptScanner = () => {
  const { dispatch } = useApp();
  const [isScanning, setIsScanning] = useState(false);
  const [scannedItems, setScannedItems] = useState([]);
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [newItem, setNewItem] = useState({
    itemName: '',
    quantity: '',
    unit: '',
    category: 'Other'
  });

  // Simulate OCR processing
  const simulateReceiptScan = () => {
    setIsScanning(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const mockItems = [
        { itemName: 'Bananas', quantity: '6', unit: 'pieces', category: 'Fruits' },
        { itemName: 'Milk', quantity: '1', unit: 'gallon', category: 'Dairy' },
        { itemName: 'Bread', quantity: '1', unit: 'loaf', category: 'Bakery' },
        { itemName: 'Eggs', quantity: '12', unit: 'pieces', category: 'Dairy' },
        { itemName: 'Tomatoes', quantity: '3', unit: 'pieces', category: 'Vegetables' }
      ];
      
      setScannedItems(mockItems);
      setIsScanning(false);
    }, 2000);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      simulateReceiptScan();
    }
  };

  const addItemToPantry = (item) => {
    const pantryItem = {
      pantryItemId: Date.now().toString(),
      ...item,
      quantity: parseFloat(item.quantity),
      addedDate: new Date().toISOString(),
      expiryDateEstimate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days default
    };

    dispatch({ type: 'ADD_PANTRY_ITEMS', payload: [pantryItem] });
    
    // Remove from scanned items
    setScannedItems(scannedItems.filter(scanned => scanned !== item));
  };

  const addAllToPantry = () => {
    const pantryItems = scannedItems.map(item => ({
      pantryItemId: Date.now().toString() + Math.random(),
      ...item,
      quantity: parseFloat(item.quantity),
      addedDate: new Date().toISOString(),
      expiryDateEstimate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    }));

    dispatch({ type: 'ADD_PANTRY_ITEMS', payload: pantryItems });
    setScannedItems([]);
  };

  const handleManualAdd = () => {
    if (newItem.itemName && newItem.quantity) {
      addItemToPantry(newItem);
      setNewItem({ itemName: '', quantity: '', unit: '', category: 'Other' });
      setShowManualEntry(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <Card variant="glass" className="p-6">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center space-x-2">
          <Camera className="w-6 h-6" />
          <span>Receipt Scanner</span>
        </h2>
        <p className="text-white/70 mb-6">
          Upload a photo of your grocery receipt and we'll automatically add items to your pantry.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button 
            onClick={simulateReceiptScan}
            disabled={isScanning}
            variant="primary"
            className="flex items-center justify-center space-x-2 p-4"
          >
            {isScanning ? <Loader2 className="w-5 h-5 animate-spin" /> : <Camera className="w-5 h-5" />}
            <span>{isScanning ? 'Scanning...' : 'Take Photo'}</span>
          </Button>

          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
              disabled={isScanning}
            />
            <Button 
              variant="outline"
              disabled={isScanning}
              className="w-full flex items-center justify-center space-x-2 p-4"
              as="span"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Image</span>
            </Button>
          </label>
        </div>
      </Card>

      {/* Scanned Items */}
      {scannedItems.length > 0 && (
        <Card variant="glass" className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Scanned Items</h3>
            <Button onClick={addAllToPantry} variant="accent" size="sm">
              Add All to Pantry
            </Button>
          </div>
          
          <div className="space-y-3">
            {scannedItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div>
                  <p className="text-white font-medium">{item.itemName}</p>
                  <p className="text-white/70 text-sm">{item.quantity} {item.unit} • {item.category}</p>
                </div>
                <Button 
                  onClick={() => addItemToPantry(item)}
                  variant="primary"
                  size="sm"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Manual Entry */}
      <Card variant="glass" className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Manual Entry</h3>
          <Button 
            onClick={() => setShowManualEntry(!showManualEntry)}
            variant="outline"
            size="sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Item
          </Button>
        </div>

        {showManualEntry && (
          <div className="space-y-4">
            <Input
              placeholder="Item name (e.g., Apples)"
              value={newItem.itemName}
              onChange={(e) => setNewItem({ ...newItem, itemName: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="number"
                placeholder="Quantity"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
              />
              <Input
                placeholder="Unit (e.g., lbs, pieces)"
                value={newItem.unit}
                onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
              />
            </div>
            <select
              value={newItem.category}
              onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="Fruits">Fruits</option>
              <option value="Vegetables">Vegetables</option>
              <option value="Dairy">Dairy</option>
              <option value="Protein">Protein</option>
              <option value="Grains">Grains</option>
              <option value="Bakery">Bakery</option>
              <option value="Other">Other</option>
            </select>
            <Button onClick={handleManualAdd} variant="primary" className="w-full">
              Add to Pantry
            </Button>
          </div>
        )}
      </Card>

      {/* Tips */}
      <Alert variant="info">
        <div>
          <h4 className="font-semibold mb-1">Scanning Tips</h4>
          <ul className="text-sm space-y-1">
            <li>• Ensure the receipt is well-lit and clearly visible</li>
            <li>• Keep the camera steady while taking the photo</li>
            <li>• Review scanned items before adding to your pantry</li>
          </ul>
        </div>
      </Alert>
    </div>
  );
};

export default ReceiptScanner;