import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-300px)] flex items-center justify-center py-12 px-4">
      <div className="text-center">
        <div className="mb-6">
          <div className="text-8xl font-bold text-primary/20">404</div>
        </div>
        <h1 className="text-3xl font-bold text-text mb-4">
          Página no encontrada
        </h1>
        <p className="text-text-light mb-8 max-w-md mx-auto">
          La página que buscas no existe o ha sido movida.
          Verifica la URL o vuelve al inicio.
        </p>
        <Link
          href="/"
          className="inline-block bg-primary text-white px-8 py-3 rounded font-semibold
                     hover:bg-primary-dark transition-colors"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
