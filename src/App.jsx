import { BrowserRouter, Routes, Route } from "react-router-dom";
import { initialHabits } from "./data/habitsData";
import { useLocalStorage } from "./hooks/useLocalStorage";
import Navbar from "./components/Navbar";
import DashboardPage from "./pages/DashboardPage";
import ExplorePage from "./pages/ExplorePage";
import DetailPage from "./pages/DetailPage";
import ManagePage from "./pages/ManagePage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  const [habits, setHabits] = useLocalStorage("habitpulse_habits_v1", initialHabits);

  function handleAddHabit(newHabit) {
    setHabits((prev) => [newHabit, ...prev]);
  }

  function handleUpdateHabit(updatedHabit) {
    setHabits((prev) =>
      prev.map((item) => (item.id === updatedHabit.id ? updatedHabit : item))
    );
  }

  function handleDeleteHabit(id) {
    setHabits((prev) => prev.filter((item) => item.id !== id));
  }

  function handleIncrementWeek(id) {
    setHabits((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextCompleted = Math.min(
          Number(item.weeklyTarget || 7),
          Number(item.completedThisWeek || 0) + 1
        );
        return { ...item, completedThisWeek: nextCompleted };
      })
    );
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-6">
          <Routes>
            <Route path="/" element={<DashboardPage habits={habits} />} />
            <Route
              path="/explore"
              element={
                <ExplorePage
                  habits={habits}
                  onIncrementWeek={handleIncrementWeek}
                />
              }
            />
            <Route
              path="/explore/:id"
              element={
                <DetailPage
                  habits={habits}
                  onIncrementWeek={handleIncrementWeek}
                />
              }
            />
            <Route
              path="/manage"
              element={
                <ManagePage
                  habits={habits}
                  onAddHabit={handleAddHabit}
                  onUpdateHabit={handleUpdateHabit}
                  onDeleteHabit={handleDeleteHabit}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}