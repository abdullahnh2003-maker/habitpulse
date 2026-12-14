// src/pages/AboutPage.jsx
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      <h1 className="text-2xl font-bold text-slate-900">Tentang HabitPulse</h1>
      <p className="text-sm leading-relaxed text-slate-600">
        HabitPulse adalah aplikasi pelacak kebiasaan dan target mingguan yang dibangun
        menggunakan React, Vite, Tailwind CSS, React Router DOM, dan Chart.js.
      </p>
      <div className="space-y-2 text-sm text-slate-700">
        <p>
          <span className="font-semibold">Fitur Utama:</span> Dashboard statistik &
          grafik, pencarian dan filter kebiasaan, halaman detail per ID, serta CRUD
          penuh dengan penyimpanan <code className="text-xs">localStorage</code>.
        </p>
        <p>
          <span className="font-semibold">Fitur Unik:</span> Target mingguan (jumlah
          hari per minggu) dengan indikator persentase capaian dan tombol tambah hari
          cepat.
        </p>
        <p>
          <span className="font-semibold">Pembuat:</span> Dibuat untuk proyek tugas
          akhir React Vibe Coding Challenge (data fiktif).
        </p>
      </div>
    </div>
  );
}