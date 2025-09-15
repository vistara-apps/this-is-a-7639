import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Camera, 
  Package, 
  CalendarDays, 
  ShoppingCart, 
  AlertTriangle,
  TrendingUp,
  Clock
} from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Alert from './ui/Alert';

const Dashboard = () => {
  const { state } = useApp();
  const { pantryItems, expiringItems, mealPlans } = state;

  const stats = [
    {
      label: 'Pantry Items',
      value: pantryItems.length,
      icon: Package,
      color: 'text-accent'
    },
    {
      label: 'Expiring Soon',
      value: expiringItems.length,
      icon: AlertTriangle,
      color: 'text-yellow-400'
    },
    {
      label: 'Meal Plans',
      value: mealPlans.length,
      icon: CalendarDays,
      color: 'text-primary'
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <Card variant="glass" className="p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">
            Welcome to PantryPal! 👋
          </h2>
          <p className="text-white/70">
            Scan, Plan, Cook: Your Smart Kitchen Assistant
          </p>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} variant="glass" className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">{label}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
              </div>
              <Icon className={`w-8 h-8 ${color}`} />
            </div>
          </Card>
        ))}
      </div>

      {/* Expiring Items Alert */}
      {expiringItems.length > 0 && (
        <Alert variant="warning">
          <div>
            <h4 className="font-semibold mb-1">Items Expiring Soon!</h4>
            <p className="text-sm">
              {expiringItems.length} item(s) in your pantry are expiring within 3 days.
            </p>
            <ul className="mt-2 text-sm">
              {expiringItems.slice(0, 3).map(item => (
                <li key={item.pantryItemId} className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>{item.itemName} - {new Date(item.expiryDateEstimate).toLocaleDateString()}</span>
                </li>
              ))}
            </ul>
          </div>
        </Alert>
      )}

      {/* Quick Actions */}
      <Card variant="glass" className="p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button 
            variant="primary" 
            className="flex items-center justify-center space-x-2 p-4"
          >
            <Camera className="w-5 h-5" />
            <span>Scan Receipt</span>
          </Button>
          <Button 
            variant="secondary" 
            className="flex items-center justify-center space-x-2 p-4"
          >
            <CalendarDays className="w-5 h-5" />
            <span>Plan Meals</span>
          </Button>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card variant="glass" className="p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
          <TrendingUp className="w-5 h-5" />
          <span>Recent Pantry Items</span>
        </h3>
        <div className="space-y-3">
          {pantryItems.slice(0, 5).map(item => (
            <div key={item.pantryItemId} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <div>
                <p className="text-white font-medium">{item.itemName}</p>
                <p className="text-white/70 text-sm">{item.quantity} {item.unit}</p>
              </div>
              <div className="text-right">
                <p className="text-white/70 text-sm">{item.category}</p>
                <p className="text-white/50 text-xs">
                  Expires: {new Date(item.expiryDateEstimate).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;