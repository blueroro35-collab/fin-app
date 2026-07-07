import { NavLink } from 'react-router-dom';
import { Home, Calendar, List } from 'lucide-react';

const items = [
  { to: '/', label: '홈', icon: Home, end: true },
  { to: '/calendar', label: '달력', icon: Calendar, end: false },
  { to: '/list', label: '목록', icon: List, end: false },
];

export default function BottomNav() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex justify-center">
      <nav className="w-full max-w-app border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)]">
        <div className="flex">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className="flex flex-1 flex-col items-center gap-1 py-2.5"
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    size={24}
                    strokeWidth={isActive ? 2.4 : 2}
                    className={isActive ? 'text-primary' : 'text-caption'}
                  />
                  <span
                    className={`text-[11px] font-medium ${
                      isActive ? 'text-primary' : 'text-caption'
                    }`}
                  >
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
