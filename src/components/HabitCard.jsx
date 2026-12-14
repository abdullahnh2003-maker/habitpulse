import { Link } from "react-router-dom";

export default function HabitCard({ habit, onIncrementWeek }) {
  const target = Math.max(1, Number(habit.weeklyTarget || 1));
  const done = Number(habit.completedThisWeek || 0);
  const percent = Math.min(100, Math.round((done / target) * 100));
  const targetMet = done >= target;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-blue-300">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {habit.category}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              targetMet
                ? "bg-emerald-100 text-emerald-800"
                : habit.status === "Selesai"
                ? "bg-blue-100 text-blue-800"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {targetMet ? "Target Mingguan Tercapai" : habit.status}
          </span>
        </div>

        <h3 className="mt-3 text-base font-semibold text-slate-900">{habit.title}</h3>
        {habit.notes && (
          <p className="mt-1 line-clamp-2 text-sm text-slate-600">{habit.notes}</p>
        )}

        {/* Fitur Unik: Progres Target Mingguan */}
        <div className="mt-4">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">
              Target mingguan: {done}/{target} hari
            </span>
            <span className="font-semibold text-blue-700">{percent}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full transition-all ${
                targetMet ? "bg-emerald-600" : "bg-blue-600"
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <Link
          to={`/explore/${habit.id}`}
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Lihat detail →
        </Link>

        {onIncrementWeek && (
          <button
            type="button"
            onClick={() => onIncrementWeek(habit.id)}
            disabled={done >= target}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            +1 Hari Minggu Ini
          </button>
        )}
      </div>
    </article>
  );
}