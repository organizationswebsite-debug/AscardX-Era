import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="bg-white py-28">
      <div className="container-site max-w-xl text-center">
        <p className="inline-block rounded-md bg-gold px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink">
          Error 404
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-ink">Page Not Found</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The page you are looking for doesn’t exist or may have moved. Explore our core services
          or return to the AscardX Era homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link to="/services" className="btn-dark">
            Browse All Services
          </Link>
        </div>
      </div>
    </section>
  );
};
