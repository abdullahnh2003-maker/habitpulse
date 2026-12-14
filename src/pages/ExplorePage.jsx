import { useState } from "react";
import { Link } from "react-router-dom";
import HabitCard from "../components/HabitCard";
import SearchFilterBar from "../components/SearchFilterBar";

export default function ExplorePage({ habits, onIncrementWeek }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Semua");
  const [statusFilter, setStatusFilter] = useState("Semua");

  const filteredHabits = habits.filter((habit) => {
    const matchesSearch = habit.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    const matchesCategory =
      categoryFilter === "Semua" || habit.category === categoryFilter;
    const matchesStatus =
      statusFilter === "Semua" || habit.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  function handleReset() {
    setSearchQuery("");
    setCategoryFilter("Semua");
    setStatusFilter("Semua");
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Explore Kebiasaan</h1>
          <p className="text-sm text-slate-600">
            Cari kebiasaan, saring kategori/status, dan pantau target mingguan.
          </p>
        </div>
        <span className="text-xs font-medium text-slate-500">
          Menampilkan {filteredHabits.length} dari {habits.length} kebiasaan
        </span>
      </div>

      <SearchFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        onReset={handleReset}
      />

      {filteredHabits.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-sm font-medium text-slate-700">
            Tidak ada kebiasaan yang cocok dengan pencarian atau filter.
          </p>
          <div className="mt-3 flex justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Reset Filter
            </button>
            <Link
              to="/manage"
              className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Tambah Kebiasaan
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredHabits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onIncrementWeek={onIncrementWeek}
            />
          ))}
        </div>
      )}
    </div>
  );
}