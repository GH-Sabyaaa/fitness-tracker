import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import WorkoutForm from "./components/WorkoutForm";
import WorkoutFilter from "./components/WorkoutFilter";
import StatsChart from "./components/StatsChart";
import './index.css';
import { WorkoutCard, WorkoutList } from "./components/WorkoutCard";

function App() {
  const [workouts, setWorkouts] = useState([]);
  const [filterType, setFilterType] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("workouts")) || [];
    setWorkouts(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = (workout) => setWorkouts([...workouts, workout]);

  const filteredWorkouts = filterType ? workouts.filter(w => w.type === filterType) : workouts;

  const workoutTypes = [...new Set(workouts.map(w => w.type))];

  return (
    <div className="App">
      <Navbar />
      <WorkoutForm addWorkout={addWorkout} />
      <WorkoutFilter types={workoutTypes} filterType={filterType} setFilterType={setFilterType} />
      <WorkoutCard workouts={filteredWorkouts} />
      <StatsChart workouts={filteredWorkouts} />
      <WorkoutList workouts={workouts}/>
    </div>
  );
}

export default App;
