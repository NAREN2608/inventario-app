// src/app/offline/page.js
'use client';

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-gray-50">
      <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-6">
        <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M18.364 5.636a9 9 0 010 12.728M15.536 8.464a5 5 0 010 7.072M3 3l18 18M6.343 6.343A8.966 8.966 0 003 12a9 9 0 009 9c2.01 0 3.867-.663 5.364-1.772" />
        </svg>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Sin conexión</h1>
      <p className="text-gray-500 mb-6 max-w-xs">
        Verifica tu conexión a internet e intenta de nuevo.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="btn-primary px-8 py-3"
      >
        Reintentar
      </button>
    </div>
  );
}
