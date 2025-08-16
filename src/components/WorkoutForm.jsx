import { useState } from "react";

const WorkoutForm = ({ addWorkout }) => {
  const [type, setType] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!type || !duration || !calories) return;
    addWorkout({
      id: Date.now(),
      type,
      duration: parseInt(duration),
      calories: parseInt(calories),
      date: new Date().toISOString()
    });
    setType(""); setDuration(""); setCalories("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Workout Type" value={type} onChange={e => setType(e.target.value)} />
      <input type="number" placeholder="Duration (min)" value={duration} onChange={e => setDuration(e.target.value)} />
      <input type="number" placeholder="Calories" value={calories} onChange={e => setCalories(e.target.value)} />
      <button type="submit">Add Workout</button>
    </form>
  );
};

export default WorkoutForm;
