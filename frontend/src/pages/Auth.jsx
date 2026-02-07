import Card from "../components/Card";

export default function Auth({
                                 authMode,
                                 setAuthMode,
                                 username,
                                 setUsername,
                                 email,
                                 setEmail,
                                 password,
                                 setPassword,
                                 onRegister,
                                 onLogin,
                             }) {
    const isRegister = authMode === "register";


    return (
        <Card title="Rejestracja / Logowanie">
            <div className="mb-4 flex gap-2">
                <button
                    onClick={() => setAuthMode("login")}
                    className={`rounded-xl px-4 py-2 text-sm font-bold ${
                        !isRegister
                            ? "bg-gray-900 text-white"
                            : "border border-gray-200 bg-white hover:bg-gray-100"
                    }`}
                >
                    Logowanie
                </button>
                <button
                    onClick={() => setAuthMode("register")}
                    className={`rounded-xl px-4 py-2 text-sm font-bold ${
                        isRegister
                            ? "bg-gray-900 text-white"
                            : "border border-gray-200 bg-white hover:bg-gray-100"
                    }`}
                >
                    Rejestracja
                </button>
            </div>

            <form
                onSubmit={isRegister ? onRegister : onLogin}
                className="grid max-w-md gap-3"
            >
                <label className="grid gap-1 text-sm font-semibold text-gray-700">
                    Login
                    <input
                        className="rounded-xl border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900/20"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="np. ania"
                        autoComplete="username"
                    />
                </label>

                {isRegister && (
                    <label className="grid gap-1 text-sm font-semibold text-gray-700">
                        Email
                        <input
                            type="email"
                            className="rounded-xl border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900/20"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="np. ania@mail.com"
                            autoComplete="email"
                            required
                        />
                    </label>
                )}

                <label className="grid gap-1 text-sm font-semibold text-gray-700">
                    Hasło
                    <input
                        className="rounded-xl border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900/20"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="np. 1234"
                        type="password"
                        autoComplete={isRegister ? "new-password" : "current-password"}
                    />
                </label>

                <button
                    type="submit"
                    className="mt-1 rounded-xl bg-gray-900 px-4 py-2 text-sm font-bold text-white hover:bg-black"
                >
                    {isRegister ? "Zarejestruj" : "Zaloguj"}
                </button>

                <p className="text-xs text-gray-500">
                    {isRegister
                        ? "Po rejestracji przełącz na logowanie i zaloguj się."
                        : "Po zalogowaniu możesz wejść na stronę po logowaniu."}
                </p>
            </form>
        </Card>
    );
}
