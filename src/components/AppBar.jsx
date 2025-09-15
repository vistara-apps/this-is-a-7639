import React from 'react';
import { 
  Home, 
  Camera, 
  Package, 
  CalendarDays, 
  ShoppingCart,
  User
} from 'lucide-react';
import Button from './ui/Button';

const AppBar = ({ currentView, setCurrentView }) => {
  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'scanner', icon: Camera, label: 'Scan' },
    { id: 'pantry', icon: Package, label: 'Pantry' },
    { id: 'meals', icon: CalendarDays, label: 'Meals' },
    { id: 'shopping', icon: ShoppingCart, label: 'Shopping' }
  ];

  return (
    <>
      {/* Top Bar */}
      <header className="sticky top-0 z-50 glass-effect rounded-b-lg mb-6">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">PantryPal</h1>
              <p className="text-sm text-white/70">Smart Kitchen Assistant</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-white">
            <User className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 glass-effect border-t border-white/20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-around items-center py-2">
            {navItems.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setCurrentView(id)}
                className={`flex flex-col items-center p-2 rounded-lg transition-all duration-200 ${
                  currentView === id
                    ? 'text-accent bg-white/10'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

export default AppBar;