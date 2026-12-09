# Polskie Narzędzia Online (`narzedzia-pl`)

Kompletny, statyczny polski serwis z darmowymi narzędziami online, kalkulatorami, generatorami PDF, wzorami pism oraz poradnikiem — zbudowany w **Next.js 14 (App Router) + TypeScript + Tailwind CSS** i gotowy do bezpłatnego wdrożenia na **Cloudflare Pages**.

## Główne funkcje

- **13 stron narzędziowych** w pełni po polsku (m.in. Generator faktur PDF, Kreator CV PDF z podglądem na żywo, Generator wypowiedzenia umowy, Kalkulator urlopu wypoczynkowego, Okresu wypowiedzenia, Dni roboczych, VAT, Spalania, Święta i Długie weekendy 2027, Który tydzień roku, Ile dni do..., Licznik znaków).
- **Obsługa polskich znaków w PDF (`ą ć ę ł ń ó ś ź ż`)** dzięki lokalnym czcionkom TrueType (`public/fonts/Roboto-Regular.ttf` oraz `Roboto-Bold.ttf`) osadzanym przez `pdf-lib` i `@pdf-lib/fontkit`.
- **10 gotowych wzorów pism** pod `/wzory/...` z interaktywnym formularzem, przyciskiem kopiowania i eksportem do PDF.
- **8 artykułów poradnikowych** pod `/blog/...` połączonych linkami wewnętrznymi z odpowiednimi narzędziami.
- **SEO i RODO/AdSense**: per-page metadata (`pl-PL`), dane strukturalne JSON-LD (`WebApplication`, `FAQPage`, `BreadcrumbList`, `Article`), automatyczne `sitemap.xml` i `robots.txt`, baner zgody RODO/cookies oraz bezpieczne komponenty `<AdSlot />`.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Aplikacja uruchomi się pod adresem `http://localhost:3000`.

## Testy jednostkowe

Czyste funkcje obliczeniowe w katalogu `lib/` (daty, algorytm Wielkanocy i świąt 2027, Kodeks pracy, VAT, spalanie, faktury, statystyki tekstu oraz osadzanie polskiej czcionki w PDF) posiadają testy w `lib/__tests__/calculators.test.ts`:

```bash
npm test
```

## Budowanie wersji statycznej (`out/`)

Projekt korzysta z konfiguracji `output: 'export'` oraz `images: { unoptimized: true }` w pliku `next.config.mjs`.

```bash
npm run build
```

Po zakończeniu budowania gotowe pliki statyczne znajdują się w katalogu **`out`**.

## Wdrożenie za darmo na Cloudflare Pages

1. Wypchnij katalog projektu do repozytorium Git (GitHub / GitLab).
2. W panelu Cloudflare wybierz **Workers & Pages → Create → Pages → Connect to Git**.
3. Ustaw parametry budowania:
   - **Framework preset**: `Next.js (Static HTML Export)` lub `None`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Root directory** (jeśli projekt jest w podkatalogu): `narzedzia-pl`
   - **Environment variables**: `NODE_VERSION` = `20` (lub `22`)
4. Kliknij **Save and Deploy**.

## Gdzie zmienić nazwę serwisu, domenę i Google AdSense?

Wszystkie kluczowe ustawienia znajdują się w jednym pliku:

- **`lib/config.ts`**:
  - `SITE_NAME` — nazwa marki wyświetlana w nagłówku, stopce, meta tagach i JSON-LD
  - `SITE_DOMAIN` oraz `SITE_URL` — docelowa domena produkcyjna (używana w `canonical`, Open Graph, `sitemap.xml` i `robots.txt`)
  - `CONTACT_EMAIL` — adres e-mail na stronie Kontakt oraz w politykach
  - `ADSENSE_PUBLISHER_ID` oraz `ADSENSE_SLOTS` — identyfikator wydawcy AdSense (`ca-pub-...`) i numery slotów reklamowych (dopóki są puste, żaden skrypt reklamowy nie jest ładowany)
  - `GA_MEASUREMENT_ID` — opcjonalny identyfikator Google Analytics 4 (ładowany wyłącznie po zgodzie użytkownika w banerze cookies)
