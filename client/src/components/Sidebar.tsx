import React from 'react';
import { useLocation } from 'wouter';
import { BarChart3, Coins, Wallet, FileText, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen?: boolean;
}

export default function Sidebar({ isOpen = true }: SidebarProps) {
  const [location, navigate] = useLocation();

  const navItems = [
    { icon: Home, label: 'Overview', href: '/dashboard' },
    { icon: Coins, label: 'Tokens', href: '/dashboard/tokens' },
    { icon: Wallet, label: 'Addresses', href: '/dashboard/addresses' },
    { icon: FileText, label: 'API Docs', href: '/api-docs' },
  ];

  const isActive = (href: string) => {
    return location === href || location.startsWith(href + '/');
  };

  return (
    <aside className={cn(
      'w-64 bg-card border-r border-border transition-all duration-200',
      !isOpen && 'hidden'
    )}>
      <nav className="p-6 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <button
              key={item.href}
              onClick={() => navigate(item.href)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                active
                  ? 'bg-secondary text-primary border-l-4 border-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-border bg-card">
        <div className="text-xs text-muted-foreground space-y-2">
          <p className="font-semibold text-foreground">Quick Stats</p>
          <div className="space-y-1">
            <p>Status: <span className="text-green-600">Online</span></p>
            <p>API: <span className="text-green-600">Active</span></p>
          </div>
        </div>
      </div>
    </aside>
  );
}
