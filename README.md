# APLIKACJA WEBOWA – ZADANIE PRAKTYCZNE

## Opis projektu
Projekt przedstawia prostą aplikację webową umożliwiającą:
- rejestrację użytkownika,
- logowanie do systemu,
- wyświetlenie strony dostępnej tylko po zalogowaniu.

Aplikacja składa się z:
- backendu w języku Java (Spring Boot),
- frontendu w JavaScript (React + Tailwind CSS).

Dane użytkowników są przechowywane wyłącznie w pamięci aplikacji (bez użycia bazy danych).

---

## Technologie

### Backend
- Java 17
- Spring Boot
- Spring Web
- BCrypt (hashowanie haseł)

### Frontend
- JavaScript
- React
- Vite
- Tailwind CSS

---

## Funkcjonalności
- rejestracja użytkownika (login, email, hasło),
- walidacja unikalności loginu i adresu email,
- logowanie z użyciem sesji HTTP,
- ochrona strony „po zalogowaniu”,
- dynamiczna nawigacja zależna od stanu logowania,
- estetyczny i czytelny interfejs użytkownika.

---

## Instrukcja uruchomienia projektu

### Wymagania
- Java 17 lub nowsza
- Node.js 18 lub nowszy
- npm
- Maven

---

### 1. Uruchomienie backendu
W katalogu backend należy wykonać polecenie:
```
mvn spring-boot:run
```
Backend zostanie uruchomiony pod adresem:
http://localhost:8080

---

### 2. Uruchomienie frontendu
W katalogu frontend należy wykonać polecenia:
```
npm install
npm run dev
```
Frontend będzie dostępny pod adresem:
http://localhost:5173

---

## Przykładowy scenariusz użycia
1. Wejście na stronę główną aplikacji.
2. Przejście do zakładki „Logowanie”.
3. Rejestracja nowego użytkownika (login, email, hasło).
4. Logowanie do systemu.
5. Przejście do zakładki „Dashboard” (strona po zalogowaniu).
6. Wylogowanie z aplikacji.

---

## Wykorzystanie narzędzi AI

### Użyte narzędzie
- ChatGPT (OpenAI)

---

### Przykładowe prompty
- „Zaprojektuj prostą aplikację webową z rejestracją i logowaniem w Spring Boot i React”
- „Jak zaimplementować logowanie z użyciem HttpSession w Spring Boot?”
- „Podziel aplikację React na komponenty i zastosuj Tailwind CSS”
- „Jak zabezpieczyć rejestrację przed duplikacją loginu i emaila w aplikacji in-memory?”

---

### Sposób wykorzystania AI
Narzędzie AI było wykorzystywane jako wsparcie w:
- projektowaniu struktury aplikacji (backend i frontend),
- generowaniu szkieletu kodu,
- implementacji logiki rejestracji i logowania,
- konfiguracji CORS oraz obsługi sesji,
- refaktoryzacji komponentów React,
- poprawie czytelności i estetyki interfejsu użytkownika,
- diagnozowaniu oraz rozwiązywaniu problemów technicznych.

AI pełniło rolę asystenta programistycznego.
Ostateczna integracja kodu, decyzje architektoniczne oraz testy działania aplikacji zostały wykonane samodzielnie.

---

## Uwagi końcowe
Aplikacja została przygotowana jako projekt demonstracyjny.
Dane użytkowników są przechowywane wyłącznie w pamięci aplikacji i są tracone po restarcie backendu.
