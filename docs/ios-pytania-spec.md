# Ekran pytania w aplikacji iOS: musi działać jak strona (nauka.html, commit a0b7e17)

Dane: skopiuj do bundla najnowsze `nauka/omowienia/dz0..dz9.json` i `nauka/skroty.json` z gałęzi main.

1. Sprawdzanie jednym dotknięciem (poza egzaminem): dotknięcie odpowiedzi od razu ją sprawdza, nie ma przycisku „Sprawdź”. W egzaminie dotknięcie tylko zaznacza, nic nie jest odsłaniane do końca.
2. Eliminacja: po prawej stronie każdej odpowiedzi jest przycisk ✕ (44 pt, czerwony #FF6B6B, gdy włączony). Skreśla odpowiedź (przekreślenie, krycie 50%), a drugie dotknięcie ją przywraca. Przytrzymanie odpowiedzi też skreśla. Dotknięcie skreślonej odpowiedzi zdejmuje skreślenie i ją sprawdza. Nad odpowiedziami jest podpowiedź: „Eliminacja: ✕ obok odpowiedzi (albo przytrzymanie odpowiedzi) skreśla ją. Dotknięcie odpowiedzi od razu ją sprawdza.” W egzaminie kończy się „zaznacza ją.”
3. Omówienie medyczne: dzielimy je na akapity po „\n”.
   - Przy 3 lub więcej akapitach: pierwszy to „Tok rozumowania”, ostatni to „Jak rozwiązywać i na co uważać”, a środkowe to „Omówienie pytania”. Ostatni jest w niebieskim polu z niebieskim paskiem po lewej, a początkowe „Jak rozwiązywać:” usuwamy.
   - Przy 2 akapitach: „Tok rozumowania” i „Wiedza i wskazówki”.
   - Każde zdanie to osobny punkt listy.
   - Na czerwono (#FF6B6B) całe zdania pasujące do OM_RED (najwyżej 3 na omówienie) oraz pogrubione słowa kluczowe z OM_KEY. Liczby z jednostkami (OM_NUM) są pogrubione.
   - Wzorce i podział na zdania kopiujemy dokładnie z nauka.html: omSent, OM_RED, OM_KEY, OM_NUM, omHTML.
4. W wyjaśnieniu opcji (oeMark) początkowe „Błędna/Fałszywe…” jest na czerwono, a „Prawidłowa/Prawdziwe…” na zielono.
5. Reszta bez zmian: omówienie po odsłonięciu odpowiedzi, wyjaśnienie każdej opcji, klikalne skróty, brak sekcji „Do zapamiętania”.

Potem zwiększ numer buildu, zainstaluj na iPhonie, zrób archiwum i wyślij do App Store Connect (zgoda Blasha z 10.12.2026, 18:58). NIE klikaj „Submit for Review” i nie wpisuj żadnych haseł.
