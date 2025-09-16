"use client";
import HabitItem from "./HabitItem";

interface Habit {
  id: number;
  name: string;
  completed: boolean;
}

interface HabitListProps {
  habits: Habit[];
  onToggle: (id: number) => void;
}

export default function HabitList({ habits, onToggle }: HabitListProps) {
  if (habits.length === 0) {
    return <p className="text-center text-gray-500">No habits yet. Add one!</p>;
  }

  return (
    <ul className="space-y-2">
      {habits.map((habit) => (
        <HabitItem key={habit.id} habit={habit} onToggle={onToggle} />
      ))}
    </ul>
  );
}
