import { useState } from "react";
import HabitForm from "../components/HabitForm";

export default function ManagePage({ habits, onAddHabit, onUpdateHabit, onDeleteHabit }) {
  const [editingHabit, setEditingHabit] = useState(null);

  function handleSave(formPayload) {
    if (editingHabit) {
      onUpdateHabit({ ...formPayload, id: editingHabit.id });
      setEditingHabit(null);
    } else {
      const newHabit = {
        ...formPayload,
        id: `hab-${Date.now()}`,
      };
      onAddHabit(newHabit);
    }
  }

  function handleDeleteClick(habit) {
    const confirmed = window.confirm(
      `Hapus kebiasaan "${habit.title}"? Tindakan ini akan memperbarui penyimpanan lokal.`
    );
    if (confirmed) {
      if (editingHabit?.id === habit.id) {
        setEditingHabit(null);
      }
      onDeleteHabit(habit.id);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kelola Kebiasaan</h1>
        <p className="text-sm text-slate-600">
          Tambah kebiasaan baru, perbarui capaian target mingguan, atau hapus item.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <HabitForm
            initialHabit={editingHabit}
            onSubmitHabit={handleSave}
            onCancel={() => setEditingHabit(null)}
          />
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            <div className="border-b border-slate-200 px-4 py-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Daftar Kebiasaan Tersimpan ({habits.length})
              </h2>
            </div>

            {habits.length === 0 ? (
              <p className="p-6 text-center text-sm text-slate-500">
                Belum ada kebiasaan. Gunakan form di samping untuk menambah data.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {habits.map((habit) => (
                  <div
                    key={habit.id}
                    className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">{habit.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {habit.category} · {habit.status} · Target:{" "}
                        {habit.completedThisWeek}/{habit.weeklyTarget} hari/minggu
                      </p>
                    </div>

                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingHabit(habit)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteClick(habit)}
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}