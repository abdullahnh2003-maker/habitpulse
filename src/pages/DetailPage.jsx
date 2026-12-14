import { Link, useParams } from "react-router-dom";

export default function DetailPage({ habits, onIncrementWeek }) {
  const { id } = useParams();
  const habit = habits.find((item) => item.id === id);

  if (!habit) {
    return (
      <div className="rounded-xl border border-red-200 bg-white p-6 text-center shadow-xs">
        <h1 className="text-xl font-bold text-slate-900">Kebiasaan Tidak Ditemukan</h1>
        <p className="mt-2 text-sm text-slate-600">
          Data dengan ID <span className="font-mono text-slate-800">{id}</span> tidak
          tersedia atau sudah dihapus.
        </p>
        <Link
          to="/explore"
          className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Kembali ke Explore
        </Link>
      </div>
    );
  }

  const target = Math.max(1, Number(habit.weeklyTarget || 1));
  const done = Number(habit.completedThisWeek || 0);
  const percent = Math.min(100, Math.round((done / target) * 100));

  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
          {habit.category}
        </span>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Status: {habit.status}
        </span>
      </div>

      <h1 className="mt-4 text-2xl font-bold text-slate-900">{habit.title}</h1>
      <p className="mt-2 text-sm text-slate-600">
        {habit.notes || "Tidak ada catatan tambahan untuk kebiasaan ini."}
      </p>

      <div className="mt-6 rounded-lg bg-slate-50 p-4">
        <div className="flex items-center justify-between text-sm font-medium text-slate-800">
          <span>Progres Target Mingguan</span>
          <span>
            {done} / {target} hari ({percent}%)
          </span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full bg-blue-600 transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <Link
          to="/explore"
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          ← Kembali ke daftar
        </Link>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onIncrementWeek(habit.id)}
            disabled={done >= target}
            className="rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            +1 Hari Tercapai
          </button>
          <Link
            to="/manage"
            className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Kelola / Edit
          </Link>
        </div>
      </div>
    </div>
  );
}