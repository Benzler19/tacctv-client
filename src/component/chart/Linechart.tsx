import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import LinechartHooks from "@/hooks/component/LinechartHooks";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Linechart = () => {
  const { chartdata } = LinechartHooks("benzlong_voltage");
  return (
    <Line
      data={chartdata}
      options={{ maintainAspectRatio: false, scales: {y: {min: 0, max: 80, ticks: {stepSize: 1}}} }}
    />
  );
};

export default Linechart;
