'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function SidebarNavigation() {
  const { hasPermission } = useAuth();

  const navItems = [
    { href: '/dashboard', label: 'Home Dashboard', perm: null },
    { href: '/analytics', label: 'Analytics Hub', perm: 'view:analytics' },
    { href: '/settings', label: 'Control Panel', perm: 'manage:settings' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white h-screen p-4 flex flex-col gap-2">
      {navItems.map((item) => {
        const isAllowed = !item.perm || hasPermission(item.perm);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`p-2 rounded flex items-center justify-between transition-colors ${
              !isAllowed 
                ? 'hover:bg-slate-800 text-white' 
                : 'text-slate-500 hover:text-slate-400 hover:bg-slate-800/50'
            }`}
          >
            <span>{item.label}</span>
            {!isAllowed && <span className="text-xs">🔒</span>}
          </Link>
        );
      })}
    </aside>
  );
}
