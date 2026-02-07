import Card from "../components/Card";

export default function Home({ setPage, me }) {
    return (
        <Card title="Strona główna">
            <p className="text-gray-700">
                To jest przykładowa strona główna aplikacji przygotowanej na zadanie praktyczne.
                Zawiera prostą nawigację oraz obsługę rejestracji i logowania.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                    <h3 className="mb-2 font-bold">Co potrafi ta aplikacja?</h3>
                    <ul className="list-disc space-y-1 pl-5 text-gray-700">
                        <li>Rejestracja użytkownika (dane w pamięci backendu)</li>
                        <li>Logowanie i sesja po stronie serwera</li>
                        <li>Strona dostępna tylko po zalogowaniu</li>
                    </ul>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                    <h3 className="mb-2 font-bold">Jak zacząć?</h3>
                    <ol className="list-decimal space-y-1 pl-5 text-gray-700">
                        <li>Wejdź w „Rejestracja / Logowanie”</li>
                        <li>Zarejestruj konto</li>
                        <li>Zaloguj się</li>
                        <li>Wejdź w „Dashboard”</li>
                    </ol>

                    <div className="mt-4 flex flex-wrap gap-2">
                        <button
                            onClick={() => setPage("auth")}
                            className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-bold text-white hover:bg-black"
                        >
                            Przejdź do logowania
                        </button>
                        <button
                            onClick={() => me && setPage("dashboard")}
                            disabled={!me}
                            className={`rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold hover:bg-gray-100 ${
                                !me ? "opacity-50 cursor-not-allowed" : ""
                            }`}
                        >
                            Przejdź do strony po logowaniu
                        </button>
                    </div>
                </div>
            </div>
        </Card>
    );
}
