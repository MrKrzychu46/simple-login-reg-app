import Card from "../components/Card";

export default function Dashboard({ me, dashboard, onLoad }) {
    return (
        <Card title="Strona po zalogowaniu">
            {me ? (
                <>
                    <p className="text-gray-700">
                        Witaj, <b>{me.username}</b>! Ta sekcja jest dostępna tylko dla zalogowanych.
                    </p>

                    <button
                        onClick={onLoad}
                        className="mt-4 rounded-xl bg-gray-900 px-4 py-2 text-sm font-bold text-white hover:bg-black"
                    >
                        Pobierz zawartość z backendu (/api/secure)
                    </button>

                    {dashboard ? (
                        <div className="mt-5">
                            <h3 className="mb-2 font-bold">Odpowiedź z backendu:</h3>
                            <pre className="overflow-auto rounded-2xl bg-gray-900 p-4 text-sm text-gray-100">
{JSON.stringify(dashboard, null, 2)}
              </pre>

                            <div className="mt-4 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                                <h3 className="mb-2 font-bold">Przykładowa zawartość</h3>
                                <ul className="list-disc space-y-1 pl-5 text-gray-700">
                                    <li>Status konta: aktywne</li>
                                    <li>Rola: USER</li>
                                    <li>Ostatnie logowanie: (przykładowe)</li>
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <div className="mt-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-gray-700">
                            <b>Brak danych z backendu</b>
                            <p className="mt-1 text-sm text-gray-600">
                                Kliknij przycisk, aby pobrać odpowiedź z endpointu zabezpieczonego.
                            </p>
                        </div>
                    )}
                </>
            ) : (
                <p className="text-red-600">Nie jesteś zalogowany.</p>
            )}
        </Card>
    );
}
