import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface LegalPageLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export default function LegalPageLayout({
  title,
  subtitle,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="bg-[#F9F9F6] min-h-[75vh] py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#2C2C2C] hover:text-[#B8952F] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <header className="pb-8 border-b border-[#E5E5E5]">
          {subtitle && (
            <p className="text-xs uppercase tracking-[0.16em] text-[#B8952F] font-medium mb-2">
              {subtitle}
            </p>
          )}
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-[1px] uppercase text-[#0A0A0A]">
            {title}
          </h1>
        </header>

        <div className="mt-8 space-y-8 text-[15px] leading-[1.75] text-[#2C2C2C]">
          {children}
        </div>
      </div>
    </div>
  );
}
