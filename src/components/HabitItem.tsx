"use client";

interface Habit {
  id: number;
  name: string;
  completed: boolean;
}

interface HabitItemProps {
  habit: Habit;
  onToggle: (id: number) => void;
}

export default function HabitItem({ habit, onToggle }: HabitItemProps) {
  return (
    <li
      onClick={() => onToggle(habit.id)}
      className={`cursor-pointer p-3 border rounded-lg flex items-center justify-between ${
        habit.completed ? "bg-green-100 line-through text-gray-600" : "bg-gray-50"
      }`}
    >
      {habit.name}
      <span className="text-sm text-gray-400">
        {habit.completed ? "✅" : "⭕"}
      </span>
    </li>
  );
}
