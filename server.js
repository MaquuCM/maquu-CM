MAQUU COMMUNITY — WERSJA Z PRAWDZIWĄ PŁATNOŚCIĄ

1. Załóż konto Stripe i uzupełnij dane firmy/sprzedawcy oraz rachunek do wypłat.
2. Skopiuj STRIPE_SECRET_KEY do zmiennych środowiskowych serwera. NIE wkładaj klucza secret do HTML ani nie wysyłaj go nikomu.
3. Ustaw BASE_URL na adres strony, np. https://maquu.pl
4. Uruchom:
   npm install
   npm start
5. W Stripe ustaw webhook na:
   https://TWOJA-DOMENA.pl/api/stripe-webhook
   i ustaw STRIPE_WEBHOOK_SECRET.
6. W Stripe włącz potrzebne metody płatności.

Sklep tworzy sesję Stripe Checkout po kliknięciu "Przejdź do płatności".
Klient podaje dane dostawy na bezpiecznym checkoutcie Stripe.
Opłacone zamówienia są zapisywane w orders.json przez webhook.

WAŻNE:
- Nie wkładaj STRIPE_SECRET_KEY do index.html.
- Apple Pay wymaga konfiguracji domeny w Stripe; Stripe podaje, że na stronie trzeba dodać domenę i przejść jej weryfikację.
- Dostępność metod płatności zależy od konta, kraju i urządzenia.
- Przed sprzedażą na żywo ustaw regulamin, politykę prywatności, informacje o sprzedawcy, zasady zwrotów/reklamacji i poprawne dane podatkowe.
