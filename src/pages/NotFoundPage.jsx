// src/pages/NotFoundPage.jsx
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs">
      <p className="text-sm font-bold text-blue-600">404</p>
      <h1 className="mt-1 text-2xl font-bold text-slate-900">Halaman Tidak Ditemukan</h1>
      <p className="mt-2 text-sm text-slate-600">
        Alamat URL yang kamu buka tidak terdaftar pada aplikasi ini.
      </p>
      <Link
        to="/"
        className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Kembali ke Dashboard
      </Link>
    </div>
  );
}