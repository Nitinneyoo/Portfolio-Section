import React from 'react';
import { Navbar } from './Navbar';
import { Background } from './Background';
import { InteractiveBackground } from './InteractiveBackground';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen font-sans text-gray-100 bg-background">
      <Background />
      <InteractiveBackground />
      <Navbar />
      <main className="pt-16">
        {children}
      </main>
      <footer className="py-8 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Nitin Singh. Built with React, Tailwind v4 & Hono.</p>
      </footer>
    </div>
  );
}
