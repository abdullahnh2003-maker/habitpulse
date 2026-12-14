import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import HabitChart from "../components/HabitChart";

export default function DashboardPage({ habits }) {
  const [ideas, setIdeas] = useState([]);
  const [loadingIdeas, setLoadingIdeas] = useState(true);
  const [errorIdeas, setErrorIdeas] = useState("");

  useEffect(() => {
    let ignore = false;

    async function fetchIdeas() {
      setLoadingIdeas(true);
      setErrorIdeas("");
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/todos?_limit=4"
        );
        if (!res.ok) {
          throw new Error(`HTTP error ${res.status}`);
        }
        const data = await res.json();
        if (!ignore) {
          setIdeas(data);
        }
      } catch (err) {
        if (!ignore) {
          setErrorIdeas("Gagal memuat inspirasi tugas dari API publik.");
        }
      } finally {
        if (!ignore) {
          setLoadingIdeas(false);
        }
      }
    }

    fetchIdeas();
    return () => {
      ignore = true;
    };
  }, []);

  const totalHabits = habits.length;
  const activeHabits = habits.filter((h) => h.status === "Aktif").length;
  const metWeeklyTargets = habits.filter(
    (h) => Number(h.completedThisWeek) >= Number(h.weeklyTarget)
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Kebiasaan</h1>
          <p className="text-sm text-slate-600">
            Ringkasan progres harian dan pencapaian target mingguanmu.
          </p>
        </div>
        <Link
          to="/manage"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + Kelola Kebiasaan
        </Link>
      </div>

      {/* Minimal 3 Kartu Statistik */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Kebiasaan"
          value={totalHabits}
          subtext="Tersimpan di browser (localStorage)"
        />
        <StatCard
          label="Kebiasaan Aktif"
          value={activeHabits}
          subtext="Sedang dijalankan minggu ini"
        />
        <StatCard
          label="Target Mingguan Tercapai"
          value={`${metWeeklyTargets}/${totalHabits || 0}`}
          subtext="Fitur unik: target hari per minggu"
        />
      </div>

      {/* Grafik Chart.js + Panel API */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <HabitChart habits={habits} />
        </div>

        <aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <h2 className="text-base font-semibold text-slate-900">
            Inspirasi Aktivitas (API)
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Contoh daftar aktivitas dari JSONPlaceholder (read-only).
          </p>

          {loadingIdeas && (
            <p className="mt-4 text-sm text-slate-500">Memuat inspirasi...</p>
          )}

          {errorIdeas && (
            <p
              role="alert"
              className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-700"
            >
              {errorIdeas}
            </p>
          )}

          {!loadingIdeas && !errorIdeas && ideas.length === 0 && (
            <p className="mt-4 text-sm text-slate-500">Tidak ada inspirasi tersedia.</p>
          )}

          {!loadingIdeas && !errorIdeas && ideas.length > 0 && (
            <ul className="mt-4 space-y-2.5">
              {ideas.map((item) => (
                <li
                  key={item.id}
                  className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-700"
                >
                  <span className="font-semibold text-slate-900">#{item.id}</span>{" "}
                  {item.title}
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    </div>
  );
}