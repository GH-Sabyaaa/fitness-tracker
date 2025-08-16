import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement);

const StatsChart = ({ workouts }) => {
  const chartData = {
    labels: workouts.map(w => new Date(w.date).toLocaleDateString()),
    datasets: [
      {
        label: "Calories Burned",
        data: workouts.map(w => w.calories),
        backgroundColor: "rgba(75, 192, 192, 0.6)"
      }
    ]
  };

  return <Bar data={chartData} />;
};

export default StatsChart;
