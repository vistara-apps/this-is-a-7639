import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  user: {
    userId: '1',
    email: 'user@example.com',
    preferences: {
      dietary: [],
      skillLevel: 'intermediate',
      householdSize: 2
    },
    subscriptionTier: 'free'
  },
  pantryItems: [
    {
      pantryItemId: '1',
      itemName: 'Chicken Breast',
      quantity: 2,
      unit: 'lbs',
      addedDate: new Date().toISOString(),
      expiryDateEstimate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      category: 'Protein'
    },
    {
      pantryItemId: '2',
      itemName: 'Broccoli',
      quantity: 1,
      unit: 'head',
      addedDate: new Date().toISOString(),
      expiryDateEstimate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      category: 'Vegetables'
    },
    {
      pantryItemId: '3',
      itemName: 'Rice',
      quantity: 3,
      unit: 'cups',
      addedDate: new Date().toISOString(),
      expiryDateEstimate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      category: 'Grains'
    }
  ],
  mealPlans: [],
  recipes: [
    {
      recipeId: '1',
      name: 'Chicken and Broccoli Stir Fry',
      description: 'A healthy and quick dinner option',
      ingredients: ['Chicken Breast', 'Broccoli', 'Rice', 'Soy Sauce', 'Garlic'],
      instructions: ['Cook rice', 'Stir fry chicken', 'Add broccoli', 'Season with soy sauce'],
      prepTime: 10,
      cookTime: 15,
      dietaryTags: ['High Protein', 'Gluten Free'],
      skillLevel: 'easy'
    }
  ],
  shoppingList: [],
  expiringItems: []
};

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_PANTRY_ITEMS':
      return {
        ...state,
        pantryItems: [...state.pantryItems, ...action.payload]
      };
    case 'UPDATE_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: state.pantryItems.map(item =>
          item.pantryItemId === action.payload.id
            ? { ...item, ...action.payload.updates }
            : item
        )
      };
    case 'DELETE_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: state.pantryItems.filter(item => item.pantryItemId !== action.payload)
      };
    case 'ADD_RECIPE':
      return {
        ...state,
        recipes: [...state.recipes, action.payload]
      };
    case 'SET_MEAL_PLAN':
      return {
        ...state,
        mealPlans: [action.payload]
      };
    case 'UPDATE_SHOPPING_LIST':
      return {
        ...state,
        shoppingList: action.payload
      };
    case 'SET_EXPIRING_ITEMS':
      return {
        ...state,
        expiringItems: action.payload
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Check for expiring items on load and periodically
  useEffect(() => {
    const checkExpiringItems = () => {
      const now = new Date();
      const threeDaysFromNow = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
      
      const expiring = state.pantryItems.filter(item => {
        const expiryDate = new Date(item.expiryDateEstimate);
        return expiryDate <= threeDaysFromNow;
      });
      
      dispatch({ type: 'SET_EXPIRING_ITEMS', payload: expiring });
    };

    checkExpiringItems();
    const interval = setInterval(checkExpiringItems, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [state.pantryItems]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}