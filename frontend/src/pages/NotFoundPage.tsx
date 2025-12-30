import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <section className="mx-auto max-w-lg rounded-2xl bg-white/90 p-8 text-center shadow-lg">
      <p className="text-sm uppercase tracking-[0.2em] text-accent">404</p>
      <h2 className="mt-2 text-3xl font-bold">Page not found</h2>
      <p className="mt-2 text-slate-600">The page you are looking for does not exist.</p>
      <Link to="/" className="mt-4 inline-block rounded-lg bg-ink px-4 py-2 font-semibold text-white shadow">
        Go home
      </Link>
    </section>
  );
};

export default NotFoundPage;
