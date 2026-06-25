import React from "react";

export const PageContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
      {children}
    </main>
  );
};
