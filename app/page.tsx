'use client';

import { useState } from 'react';

interface Food {
  id: number;
  name: string;
  calories: number;
}

export default function CalorieTracker() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [dailyGoal, setDailyGoal] = useState(2000);
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState('2000');

  const totalCalories = foods.reduce((sum, food) => sum + food.calories, 0);
  const progress = (totalCalories / dailyGoal) * 100;

  const addFood = (e: React.FormEvent) => {
    e.preventDefault();
    if (foodName.trim() && calories && Number(calories) > 0) {
      const newFood: Food = {
        id: Date.now(),
        name: foodName.trim(),
        calories: Number(calories),
      };
      setFoods([...foods, newFood]);
      setFoodName('');
      setCalories('');
    }
  };

  const removeFood = (id: number) => {
    setFoods(foods.filter((food) => food.id !== id));
  };

  const updateGoal = () => {
    const newGoal = Number(goalInput);
    if (newGoal > 0) {
      setDailyGoal(newGoal);
      setEditingGoal(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Calorie Tracker
        </h1>

        {/* Daily Goal Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-700">Daily Goal</h2>
            {!editingGoal ? (
              <button
                onClick={() => {
                  setEditingGoal(true);
                  setGoalInput(dailyGoal.toString());
                }}
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
              >
                Edit
              </button>
            ) : (
              <div className="flex gap-2">
                <input
                  type="number"
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  className="w-24 px-2 py-1 border border-gray-300 rounded text-sm"
                  min="1"
                />
                <button
                  onClick={updateGoal}
                  className="text-sm text-green-600 hover:text-green-700 font-medium"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingGoal(false)}
                  className="text-sm text-gray-600 hover:text-gray-700 font-medium"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-2xl font-bold">
              <span className="text-indigo-600">{totalCalories}</span>
              <span className="text-gray-400">/</span>
              <span className="text-gray-700">{dailyGoal}</span>
              <span className="text-sm text-gray-500 self-end">calories</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  progress > 100 ? 'bg-red-500' : 'bg-indigo-600'
                }`}
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>

            <div className="text-right text-sm text-gray-600">
              {dailyGoal - totalCalories > 0 ? (
                <span>{dailyGoal - totalCalories} calories remaining</span>
              ) : (
                <span className="text-red-600">
                  {totalCalories - dailyGoal} calories over goal
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Add Food Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Add Food</h2>
          <form onSubmit={addFood} className="space-y-4">
            <div>
              <label htmlFor="foodName" className="block text-sm font-medium text-gray-700 mb-1">
                Food Name
              </label>
              <input
                type="text"
                id="foodName"
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="e.g., Chicken Breast"
                required
              />
            </div>
            <div>
              <label htmlFor="calories" className="block text-sm font-medium text-gray-700 mb-1">
                Calories
              </label>
              <input
                type="number"
                id="calories"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="e.g., 165"
                min="1"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Add Food
            </button>
          </form>
        </div>

        {/* Food List */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Today's Foods ({foods.length})
          </h2>
          {foods.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No foods added yet. Start tracking your calories!
            </p>
          ) : (
            <ul className="space-y-2">
              {foods.map((food) => (
                <li
                  key={food.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <span className="font-medium text-gray-800">{food.name}</span>
                    <span className="text-gray-600 ml-2">
                      ({food.calories} cal)
                    </span>
                  </div>
                  <button
                    onClick={() => removeFood(food.id)}
                    className="text-red-600 hover:text-red-700 font-medium text-sm"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
