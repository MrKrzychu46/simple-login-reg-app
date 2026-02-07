export default function Navbar({ page, setPage, me, onLogout }) {
    const linkClass = (key) =>
        [
            "rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150",
            page === key
                ? "bg-gray-900 text-white shadow-sm"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100 hover:border-gray-300",
        ].join(" ");

    const NavButton = ({ to, children }) => (
        <button
            type="button"
            className={linkClass(to)}
            onClick={() => setPage(to)}
            aria-current={page === to ? "page" : undefined}
        >
            {children}
        </button>
    );

    return (
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/80 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
                {/* LEFT – logo */}
                <button
                    type="button"
                    onClick={() => setPage("home")}
                    className="group text-left"
                    aria-label="Przejdź na stronę główną"
                >
                    <div className="text-lg font-extrabold tracking-tight text-gray-900 group-hover:opacity-90">
                        Praktyka
                    </div>
                </button>

                {/* CENTER – navigation (desktop) */}
                <nav className="hidden items-center gap-2 md:flex" aria-label="Nawigacja">
                    <NavButton to="home">Home</NavButton>

                    {!me && <NavButton to="auth">Logowanie/Rejestracja</NavButton>}

                    {me && <NavButton to="dashboard">Dashboard</NavButton>}
                </nav>

                {/* RIGHT – user status */}
                <div className="flex items-center gap-3">
                    {me ? (
                        <>
              <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  {me.username}
              </span>

                            <button
                                type="button"
                                onClick={onLogout}
                                className="rounded-xl border border-red-200 bg-white px-3 py-2 text-sm font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-50"
                            >
                                Wyloguj
                            </button>
                        </>
                    ) : (
                        <span className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
              Niezalogowany
            </span>
                    )}
                </div>
            </div>

            {/* MOBILE NAV */}
            <nav
                className="flex justify-center gap-2 border-t border-gray-200 bg-white/70 px-4 py-2 md:hidden"
                aria-label="Nawigacja mobilna"
            >
                <NavButton to="home">Home</NavButton>

                {!me && <NavButton to="auth">Logowanie</NavButton>}

                {me && <NavButton to="dashboard">Dashboard</NavButton>}
            </nav>
        </header>
    );
}
