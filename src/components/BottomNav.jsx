import { NavLink } from 'react-router-dom';

export default function BottomNav() {
  const navItems = [
    {
      name: 'Home',
      path: '/',
      icon: (isActive) => (
        <svg
          viewBox="0 0 24 24"
          className="w-7 h-7 transition-transform duration-200"
          fill={isActive ? '#FBBF24' : 'none'}
          stroke="#291509"
          strokeWidth="2.3"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
          />
        </svg>
      ),
    },
    {
      name: 'Materi',
      path: '/materi',
      icon: (isActive) => (
        <svg
          viewBox="0 0 24 24"
          className="w-7 h-7 transition-transform duration-200"
          fill={isActive ? '#FBBF24' : 'none'}
          stroke="#291509"
          strokeWidth="2.3"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.5C10.5 5.3 8.2 4.8 5 5v13c3.2-.2 5.5.3 7 1.5 1.5-1.2 3.8-1.7 7-1.5V5c-3.2-.2-5.5.3-7 1.5z"
          />
          <path
            strokeLinecap="round"
            d="M12 6.5v13M7.5 9.5h2M7.5 13h2M14.5 9.5h2M14.5 13h2"
          />
        </svg>
      ),
    },
    {
      name: 'Quiz',
      path: '/quiz',
      isCenter: true,
      icon: (isActive) => (
        <svg
          viewBox="0 0 24 24"
          className="w-9 h-9 transition-transform duration-200"
          fill="none"
          stroke="#291509"
          strokeWidth="2.2"
        >
          {/* Badan Clipboard */}
          <rect
            x="4.5"
            y="4.5"
            width="12.5"
            height="16"
            rx="2.2"
            fill={isActive ? '#FBBF24' : '#FAF6F0'}
          />
          {/* Penjepit Atas */}
          <path
            d="M8.5 2.5h4.5v3H8.5z"
            fill={isActive ? '#F59E0B' : '#FAF6F0'}
            strokeLinejoin="round"
          />
          {/* Garis Soal */}
          <path strokeLinecap="round" d="M8 9.5h5.5M8 13h3.5" />
          {/* Pensil di Pojok Kanan Bawah */}
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.5 16l4.8-4.8 1.7 1.7-4.8 4.8H14.5V16z"
            fill={isActive ? '#F59E0B' : '#FAF6F0'}
          />
        </svg>
      ),
    },
    {
      name: 'About',
      path: '/about',
      icon: (isActive) => (
        <svg
          viewBox="0 0 24 24"
          className="w-7 h-7 transition-transform duration-200"
          fill="none"
          stroke="#291509"
          strokeWidth="2.3"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            fill={isActive ? '#FBBF24' : 'none'}
            strokeDasharray="3.2 1.8"
          />
          <path strokeLinecap="round" d="M12 11v5M12 8h.01" />
        </svg>
      ),
    },
    {
      name: 'Credits',
      path: '/credits',
      icon: (isActive) => (
        <svg
          viewBox="0 0 24 24"
          className="w-7 h-7 transition-transform duration-200"
          fill="none"
          stroke="#291509"
          strokeWidth="2.3"
        >
          <rect
            x="2.5"
            y="5"
            width="19"
            height="14"
            rx="2.5"
            fill={isActive ? '#FBBF24' : 'none'}
          />
          <circle
            cx="8.5"
            cy="10.5"
            r="2"
            fill={isActive ? '#FAF6F0' : 'none'}
          />
          <path
            strokeLinecap="round"
            d="M5.8 16c.6-1.6 4.8-1.6 5.4 0M14 10h4.5M14 14h3.5"
          />
        </svg>
      ),
    },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 bg-[#FAF6F0] rounded-t-[28px] shadow-[0_-6px_20px_rgba(0,0,0,0.18)] border-t border-amber-200/60 px-3 pt-2 pb-2.5">
      <ul className="flex items-end justify-around">
        {navItems.map((item) => (
          <li key={item.name} className={item.isCenter ? '-mt-5' : ''}>
            <NavLink
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 transition-all duration-200 active:scale-95 ${
                  isActive
                    ? 'text-[#E67E00] font-black scale-105'
                    : 'text-[#291509] font-bold hover:opacity-80'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={
                      item.isCenter
                        ? 'bg-[#FAF6F0] px-2 pt-1.5 pb-0.5 rounded-t-2xl'
                        : ''
                    }
                  >
                    {item.icon(isActive)}
                  </div>
                  <span className="text-[11px] tracking-tight leading-none">
                    {item.name}
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}