// src/components/WorkoutCard.jsx
import React from "react";

const WorkoutCard = ({ workout }) => (
  <div className="workout-card">
    <h3>{workout?.type}</h3>
    <p>Duration: {workout?.duration} min</p>
    <p>Calories: {workout?.calories}</p>
    <p>Date: {workout?.date ? new Date(workout.date).toLocaleDateString() : ""}</p>
  </div>
);

const WorkoutList = ({ workouts }) => {
  if (!workouts || workouts.length === 0) return <p>No workouts yet.</p>;

  return (
    <div className="workout-list">
      {workouts.map((w) => (
        w ? <WorkoutCard key={w.id} workout={w} /> : null
      ))}
    </div>
  );
};

export { WorkoutCard, WorkoutList };
