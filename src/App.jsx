import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import AppBar from './components/AppBar';
import Dashboard from './components/Dashboard';
import ReceiptScanner from './components/ReceiptScanner';
import PantryView from './components/PantryView';
import MealPlanner from './components/MealPlanner';
import ShoppingList from './components/ShoppingList';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'scanner':
        return <ReceiptScanner />;
      case 'pantry':
        return <PantryView />;
      case 'meals':
        return <MealPlanner />;
      case 'shopping':
        return <ShoppingList />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen gradient-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <AppBar currentView={currentView} setCurrentView={setCurrentView} />
          <main className="pb-20">
            {renderView()}
          </main>
        </div>
      </div>
    </AppProvider>
  );
}

export default App;