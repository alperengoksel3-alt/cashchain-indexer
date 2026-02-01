import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Menu, X } from 'lucide-react';

interface DashboardLayoutProps {
  children?: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="hidden md:block">
          <Sidebar isOpen={isSidebarOpen} />
        </div>

        {/* Mobile Sidebar Toggle */}
        <div className="md:hidden fixed bottom-4 right-4 z-40">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 bg-primary text-primary-foreground rounded-lg shadow-lg hover:bg-opacity-90"
          >
            {isSidebarOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black/50 z-30"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Mobile Sidebar */}
        {isSidebarOpen && (
          <div className="md:hidden fixed left-0 top-16 bottom-0 z-40 w-64 bg-card border-r border-border">
            <Sidebar isOpen={true} />
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          <div className="flex-1 container py-8">
            {children}
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
}
