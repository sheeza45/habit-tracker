"use client";
import { useState } from "react";
import HabitForm from "@/components/HabitForm";
import HabitList from "@/components/HabitList";

export default function Home() {
  const [habits, setHabits] = useState<{ id: number; name: string; completed: boolean }[]>([]);

  const addHabit = (name: string) => {
    setHabits([...habits, { id: Date.now(), name, completed: false }]);
  };

  const toggleHabit = (id: number) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">📅 Habit Tracker</h1>
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6">
        <HabitForm onAddHabit={addHabit} />
        <HabitList habits={habits} onToggle={toggleHabit} />
      </div>
    </main>
  );
}
