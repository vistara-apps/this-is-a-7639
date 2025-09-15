import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingCart, Plus, Check, Trash2, ListChecks } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';

const ShoppingList = () => {
  const { state, dispatch } = useApp();
  const { shoppingList, pantryItems, mealPlans } = state;
  const [newItem, setNewItem] = useState('');
  const [checkedItems, setCheckedItems] = useState(new Set());

  // Generate shopping list from meal plans
  useEffect(() => {
    if (mealPlans.length > 0) {
      const currentPlan = mealPlans[0];
      const requiredIngredients = [];
      
      if (currentPlan.meals) {
        currentPlan.meals.forEach(dayPlan => {
          ['breakfast', 'lunch', 'dinner'].forEach(mealType => {
            const meal = dayPlan[mealType];
            if (meal && meal.ingredients) {
              requiredIngredients.push(...meal.ingredients);
            }
          });
        });
      }

      // Find missing ingredients
      const pantryItemNames = pantryItems.map(item => item.itemName.toLowerCase());
      const missingIngredients = requiredIngredients.filter(ingredient => 
        !pantryItemNames.includes(ingredient.toLowerCase())
      );

      // Create unique shopping list
      const uniqueItems = [...new Set(missingIngredients)].map(item => ({
        id: Date.now().toString() + Math.random(),
        name: item,
        category: 'Meal Plan',
        checked: false
      }));

      dispatch({ type: 'UPDATE_SHOPPING_LIST', payload: uniqueItems });
    }
  }, [mealPlans, pantryItems, dispatch]);

  const addItem = () => {
    if (newItem.trim()) {
      const item = {
        id: Date.now().toString(),
        name: newItem.trim(),
        category: 'Manual',
        checked: false
      };
      dispatch({ 
        type: 'UPDATE_SHOPPING_LIST', 
        payload: [...shoppingList, item] 
      });
      setNewItem('');
    }
  };

  const toggleItem = (itemId) => {
    const newCheckedItems = new Set(checkedItems);
    if (newCheckedItems.has(itemId)) {
      newCheckedItems.delete(itemId);
    } else {
      newCheckedItems.add(itemId);
    }
    setCheckedItems(newCheckedItems);
  };

  const removeItem = (itemId) => {
    const updatedList = shoppingList.filter(item => item.id !== itemId);
    dispatch({ type: 'UPDATE_SHOPPING_LIST', payload: updatedList });
    setCheckedItems(prev => {
      const newSet = new Set(prev);
      newSet.delete(itemId);
      return newSet;
    });
  };

  const clearCheckedItems = () => {
    const remainingItems = shoppingList.filter(item => !checkedItems.has(item.id));
    dispatch({ type: 'UPDATE_SHOPPING_LIST', payload: remainingItems });
    setCheckedItems(new Set());
  };

  const categorizedItems = shoppingList.reduce((acc, item) => {
    const category = item.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {});

  const checkedCount = checkedItems.size;
  const totalCount = shoppingList.length;

  return (
    <div className="space-y-6 animate-fade-in">
      <Card variant="glass" className="p-6">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center space-x-2">
          <ShoppingCart className="w-6 h-6" />
          <span>Shopping List</span>
        </h2>
        
        {totalCount > 0 && (
          <div className="flex items-center justify-between mb-4">
            <div className="text-white/70">
              {checkedCount} of {totalCount} items checked
            </div>
            {checkedCount > 0 && (
              <Button 
                onClick={clearCheckedItems}
                variant="outline"
                size="sm"
              >
                <ListChecks className="w-4 h-4 mr-2" />
                Clear Checked
              </Button>
            )}
          </div>
        )}

        {/* Add Item */}
        <div className="flex space-x-2 mb-6">
          <Input
            placeholder="Add item to shopping list..."
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addItem()}
            className="flex-1"
          />
          <Button onClick={addItem} variant="primary">
            <Plus className="w-5 h-5" />
          </Button>
        </div>

        {/* Progress Bar */}
        {totalCount > 0 && (
          <div className="mb-6">
            <div className="w-full bg-white/10 rounded-full h-3">
              <div 
                className="bg-accent rounded-full h-3 transition-all duration-300"
                style={{ width: `${(checkedCount / totalCount) * 100}%` }}
              />
            </div>
          </div>
        )}
      </Card>

      {/* Shopping List Items */}
      {Object.keys(categorizedItems).length > 0 ? (
        <div className="space-y-4">
          {Object.entries(categorizedItems).map(([category, items]) => (
            <Card key={category} variant="glass" className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">{category}</h3>
              <div className="space-y-2">
                {items.map(item => (
                  <div 
                    key={item.id}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                      checkedItems.has(item.id) 
                        ? 'bg-green-500/20 border border-green-500/30' 
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <button
                      onClick={() => toggleItem(item.id)}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        checkedItems.has(item.id)
                          ? 'bg-green-500 border-green-500'
                          : 'border-white/30 hover:border-white/50'
                      }`}
                    >
                      {checkedItems.has(item.id) && (
                        <Check className="w-4 h-4 text-white" />
                      )}
                    </button>
                    
                    <span 
                      className={`flex-1 transition-all ${
                        checkedItems.has(item.id)
                          ? 'text-white/70 line-through'
                          : 'text-white'
                      }`}
                    >
                      {item.name}
                    </span>
                    
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-white/50 hover:text-red-400 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card variant="glass" className="p-8 text-center">
          <ShoppingCart className="w-12 h-12 text-white/50 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Your shopping list is empty</h3>
          <p className="text-white/70 mb-4">
            Generate a meal plan to automatically add missing ingredients, or add items manually.
          </p>
          <Button variant="primary">
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Item
          </Button>
        </Card>
      )}
    </div>
  );
};

export default ShoppingList;