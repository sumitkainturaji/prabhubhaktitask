import React from "react";

interface SectionWrapperProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  ornament?: boolean;
}

export function SectionWrapper({
  id,
  className = "",
  children,
  title,
  subtitle,
  ornament = true,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-20 px-4 sm:px-6 lg:px-8 relative ${className}`}
    >
      {/* Top decorative line */}
      {ornament && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-saffron-500 to-transparent" />
      )}
      <div className="max-w-7xl mx-auto">
        {(title || subtitle) && (
          <div className="text-center mb-14">
            {title && (
              <h2 className="font-heading text-3xl sm:text-4xl text-parchment-50 mb-3 tracking-wide">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-parchment-100/60 font-body text-base sm:text-lg max-w-xl mx-auto">
                {subtitle}
              </p>
            )}
            <div className="mt-5 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-saffron-600/40" />
              <span className="text-saffron-500 text-lg">✦</span>
              <span className="h-px w-12 bg-saffron-600/40" />
            </div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
