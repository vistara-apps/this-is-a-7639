import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CalendarDays, ChefHat, Loader2, RefreshCw, Clock, Users } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Alert from './ui/Alert';

const MealPlanner = () => {
  const { state, dispatch } = useApp();
  const { pantryItems, recipes, mealPlans, user } = state;
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(null);

  const generateMealPlan = async () => {
    setIsGenerating(true);
    
    // Simulate AI meal plan generation
    setTimeout(() => {
      const availableIngredients = pantryItems.map(item => item.itemName);
      const mockMealPlan = {
        mealPlanId: Date.now().toString(),
        userId: user.userId,
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        meals: [
          {
            day: 'Monday',
            breakfast: {
              name: 'Scrambled Eggs with Toast',
              ingredients: ['Eggs', 'Bread', 'Butter'],
              prepTime: 10,
              available: true
            },
            lunch: {
              name: 'Chicken and Rice Bowl',
              ingredients: ['Chicken Breast', 'Rice', 'Broccoli'],
              prepTime: 25,
              available: pantryItems.some(item => item.itemName === 'Chicken Breast')
            },
            dinner: {
              name: 'Vegetable Stir Fry',
              ingredients: ['Broccoli', 'Rice', 'Soy Sauce'],
              prepTime: 15,
              available: true
            }
          },
          {
            day: 'Tuesday',
            breakfast: {
              name: 'Banana Smoothie',
              ingredients: ['Bananas', 'Milk', 'Yogurt'],
              prepTime: 5,
              available: false
            },
            lunch: {
              name: 'Chicken Salad',
              ingredients: ['Chicken Breast', 'Lettuce', 'Tomatoes'],
              prepTime: 15,
              available: false
            },
            dinner: {
              name: 'Rice and Vegetable Curry',
              ingredients: ['Rice', 'Mixed Vegetables', 'Curry Powder'],
              prepTime: 30,
              available: true
            }
          },
          {
            day: 'Wednesday',
            breakfast: {
              name: 'Toast with Avocado',
              ingredients: ['Bread', 'Avocado', 'Salt'],
              prepTime: 5,
              available: false
            },
            lunch: {
              name: 'Leftover Curry',
              ingredients: ['Rice', 'Curry'],
              prepTime: 5,
              available: true
            },
            dinner: {
              name: 'Grilled Chicken with Vegetables',
              ingredients: ['Chicken Breast', 'Broccoli', 'Rice'],
              prepTime: 35,
              available: true
            }
          }
        ]
      };
      
      setGeneratedPlan(mockMealPlan);
      setIsGenerating(false);
    }, 2000);
  };

  const saveMealPlan = () => {
    if (generatedPlan) {
      dispatch({ type: 'SET_MEAL_PLAN', payload: generatedPlan });
      setGeneratedPlan(null);
    }
  };

  const currentMealPlan = mealPlans.length > 0 ? mealPlans[0] : null;

  return (
    <div className="space-y-6 animate-fade-in">
      <Card variant="glass" className="p-6">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center space-x-2">
          <CalendarDays className="w-6 h-6" />
          <span>Meal Planner</span>
        </h2>
        <p className="text-white/70 mb-6">
          Generate personalized meal plans based on your pantry inventory and preferences.
        </p>

        {/* Preferences Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="flex items-center space-x-2 text-white/80">
            <Users className="w-5 h-5" />
            <span>{user.preferences.householdSize} people</span>
          </div>
          <div className="flex items-center space-x-2 text-white/80">
            <ChefHat className="w-5 h-5" />
            <span>{user.preferences.skillLevel} level</span>
          </div>
          <div className="flex items-center space-x-2 text-white/80">
            <Clock className="w-5 h-5" />
            <span>Quick meals</span>
          </div>
        </div>

        <Button 
          onClick={generateMealPlan}
          disabled={isGenerating}
          variant="primary"
          className="w-full sm:w-auto flex items-center justify-center space-x-2"
        >
          {isGenerating ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <RefreshCw className="w-5 h-5" />
          )}
          <span>{isGenerating ? 'Generating Plan...' : 'Generate New Meal Plan'}</span>
        </Button>
      </Card>

      {/* Generated Meal Plan Preview */}
      {generatedPlan && (
        <Card variant="glass" className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Generated Meal Plan</h3>
            <div className="space-x-2">
              <Button onClick={generateMealPlan} variant="outline" size="sm">
                Regenerate
              </Button>
              <Button onClick={saveMealPlan} variant="primary" size="sm">
                Save Plan
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {generatedPlan.meals.map(dayPlan => (
              <MealDayCard key={dayPlan.day} dayPlan={dayPlan} />
            ))}
          </div>
        </Card>
      )}

      {/* Current Meal Plan */}
      {currentMealPlan && !generatedPlan && (
        <Card variant="glass" className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Current Meal Plan</h3>
            <Button onClick={generateMealPlan} variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              New Plan
            </Button>
          </div>

          <div className="space-y-4">
            {currentMealPlan.meals?.map(dayPlan => (
              <MealDayCard key={dayPlan.day} dayPlan={dayPlan} />
            ))}
          </div>
        </Card>
      )}

      {/* Tips */}
      <Alert variant="info">
        <div>
          <h4 className="font-semibold mb-1">Meal Planning Tips</h4>
          <ul className="text-sm space-y-1">
            <li>• Plans are generated based on your current pantry items</li>
            <li>• Green indicators show meals you can make with available ingredients</li>
            <li>• Missing ingredients will be added to your shopping list</li>
            <li>• Consider your household size and cooking skill level</li>
          </ul>
        </div>
      </Alert>
    </div>
  );
};

const MealDayCard = ({ dayPlan }) => {
  const mealTypes = ['breakfast', 'lunch', 'dinner'];

  return (
    <Card variant="outlined" className="p-4">
      <h4 className="font-semibold text-white mb-3">{dayPlan.day}</h4>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {mealTypes.map(mealType => {
          const meal = dayPlan[mealType];
          if (!meal) return null;

          return (
            <div key={mealType} className="p-3 bg-white/5 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-white/80 capitalize">{mealType}</span>
                <div className={`w-3 h-3 rounded-full ${meal.available ? 'bg-green-400' : 'bg-yellow-400'}`} />
              </div>
              <h5 className="font-medium text-white mb-1">{meal.name}</h5>
              <p className="text-xs text-white/70 mb-2">{meal.prepTime} min prep</p>
              <div className="text-xs text-white/60">
                {meal.ingredients.slice(0, 3).join(', ')}
                {meal.ingredients.length > 3 && '...'}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default MealPlanner;