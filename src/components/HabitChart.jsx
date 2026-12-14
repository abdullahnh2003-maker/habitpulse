import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { HABIT_CATEGORIES } from "../data/habitsData";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function HabitChart({ habits }) {
  const targetPerCategory = HABIT_CATEGORIES.map((cat) =>
    habits
      .filter((h) => h.category === cat)
      .reduce((sum, h) => sum + Number(h.weeklyTarget || 0), 0)
  );

  const completedPerCategory = HABIT_CATEGORIES.map((cat) =>
    habits
      .filter((h) => h.category === cat)
      .reduce((sum, h) => sum + Number(h.completedThisWeek || 0), 0)
  );

  const data = {
    labels: HABIT_CATEGORIES,
    datasets: [
      {
        label: "Target Hari / Minggu",
        data: targetPerCategory,
        backgroundColor: "rgba(148, 163, 184, 0.55)",
        borderRadius: 6,
      },
      {
        label: "Tercapai Minggu Ini",
        data: completedPerCategory,
        backgroundColor: "rgba(37, 99, 235, 0.85)",
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
      },
    },
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="mb-3">
        <h2 className="text-base font-semibold text-slate-900">
          Target vs Capaian Mingguan per Kategori
        </h2>
        <p className="text-xs text-slate-500">
          Otomatis diperbarui saat data kebiasaan ditambah, diedit, atau dihapus.
        </p>
      </div>
      <div className="h-64 w-full">
        {habits.length === 0 ? (
          <div className="flex h-full items-center justify-center rounded-lg bg-slate-50 text-sm text-slate-500">
            Belum ada data kebiasaan untuk ditampilkan pada grafik.
          </div>
        ) : (
          <Bar data={data} options={options} />
        )}
      </div>
    </div>
  );
}