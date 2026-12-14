import { useState, useEffect } from "react";
import { HABIT_CATEGORIES, HABIT_STATUSES } from "../data/habitsData";

const emptyForm = {
  title: "",
  category: HABIT_CATEGORIES[0],
  status: HABIT_STATUSES[0],
  weeklyTarget: 5,
  completedThisWeek: 0,
  notes: "",
};

export default function HabitForm({ initialHabit, onSubmitHabit, onCancel }) {
  const [formData, setFormData] = useState(emptyForm);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (initialHabit) {
      setFormData({
        title: initialHabit.title ?? "",
        category: initialHabit.category ?? HABIT_CATEGORIES[0],
        status: initialHabit.status ?? HABIT_STATUSES[0],
        weeklyTarget: initialHabit.weeklyTarget ?? 5,
        completedThisWeek: initialHabit.completedThisWeek ?? 0,
        notes: initialHabit.notes ?? "",
      });
      setErrorMsg("");
    } else {
      setFormData(emptyForm);
      setErrorMsg("");
    }
  }, [initialHabit]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "weeklyTarget" || name === "completedThisWeek" ? Number(value) : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedTitle = formData.title.trim();

    if (!trimmedTitle) {
      setErrorMsg("Nama kebiasaan wajib diisi.");
      return;
    }
    if (trimmedTitle.length < 3) {
      setErrorMsg("Nama kebiasaan minimal 3 karakter.");
      return;
    }
    if (formData.weeklyTarget < 1 || formData.weeklyTarget > 7) {
      setErrorMsg("Target mingguan harus antara 1 sampai 7 hari.");
      return;
    }
    if (formData.completedThisWeek < 0) {
      setErrorMsg("Capaian minggu ini tidak boleh kurang dari 0.");
      return;
    }
    if (formData.completedThisWeek > formData.weeklyTarget) {
      setErrorMsg("Capaian minggu ini tidak boleh melebihi target mingguan.");
      return;
    }

    setErrorMsg("");
    onSubmitHabit({
      ...formData,
      title: trimmedTitle,
      notes: formData.notes.trim(),
    });

    if (!initialHabit) {
      setFormData(emptyForm);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          {initialHabit ? "Edit Kebiasaan" : "Tambah Kebiasaan Baru"}
        </h2>
        {initialHabit && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-xs font-medium text-slate-500 hover:text-slate-800"
          >
            Batal edit
          </button>
        )}
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {errorMsg}
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium text-slate-700">
          Nama Kebiasaan *
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Contoh: Lari pagi 3 km"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-slate-700">
            Kategori
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          >
            {HABIT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-slate-700">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          >
            {HABIT_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="weeklyTarget" className="block text-sm font-medium text-slate-700">
            Target Mingguan (hari/minggu)
          </label>
          <input
            id="weeklyTarget"
            name="weeklyTarget"
            type="number"
            min={1}
            max={7}
            value={formData.weeklyTarget}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="completedThisWeek"
            className="block text-sm font-medium text-slate-700"
          >
            Tercapai Minggu Ini (hari)
          </label>
          <input
            id="completedThisWeek"
            name="completedThisWeek"
            type="number"
            min={0}
            max={7}
            value={formData.completedThisWeek}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-slate-700">
          Catatan Tambahan
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={2}
          value={formData.notes}
          onChange={handleChange}
          placeholder="Opsional: waktu terbaik atau pengingat..."
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          {initialHabit ? "Simpan Perubahan" : "Tambah Kebiasaan"}
        </button>
        {initialHabit && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}