export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTimeMinutes: number;
  category: string;
  relatedToolSlug: string;
  relatedToolLabel: string;
  secondaryLink?: { href: string; label: string };
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'ile-dni-urlopu-przysluguje-w-2027',
    title: 'Ile dni urlopu przysługuje w 2027? Zasady, staż pracy i studia',
    excerpt:
      'Sprawdź, kiedy przysługuje 20, a kiedy 26 dni urlopu wypoczynkowego, jak wlicza się szkołę i studia oraz jak policzyć urlop przy zmianie pracy lub na część etatu.',
    publishedAt: '2027-01-05',
    readTimeMinutes: 5,
    category: 'Praca i urlop',
    relatedToolSlug: 'kalkulator-urlopu-wypoczynkowego',
    relatedToolLabel: 'Oblicz swój urlop w kalkulatorze',
    secondaryLink: { href: '/wzory/podanie-o-urlop', label: 'Wzór podania o urlop' },
    sections: [
      {
        heading: 'Dwa podstawowe progi: 20 lub 26 dni urlopu wypoczynkowego',
        paragraphs: [
          'W Polsce wymiar corocznego, płatnego urlopu wypoczynkowego na umowie o pracę określa art. 154 Kodeksu pracy. Zależność jest prosta: jeżeli Twój łączny staż pracy wynosi mniej niż 10 lat, przysługuje Ci 20 dni urlopu w skali pełnego roku. Po osiągnięciu co najmniej 10 lat stażu pula rośnie do 26 dni.',
          'Warto pamiętać, że w przypadku umowy zlecenia, umowy o dzieło lub współpracy B2B ustawowy urlop wypoczynkowy z Kodeksu pracy nie obowiązuje, chyba że strony zapiszą w kontrakcie płatne dni wolne na zasadach umownych. Ponadto od 2026 roku przepisy stopniowo rozszerzają katalog okresów zaliczanych do stażu pracy (np. prowadzenie działalności gospodarczej czy umowy zlecenia po przedstawieniu zaświadczenia z ZUS), dlatego w przypadku wątpliwości warto sprawdzić swoją dokumentację kadrową.',
        ],
      },
      {
        heading: 'Jak edukacja wpływa na staż urlopowy?',
        paragraphs: [
          'Do stażu, od którego zależy wymiar urlopu, wlicza się nie tylko przepracowane lata na etacie, ale również ukończony poziom edukacji. Co ważne, okresów nauki z różnych szkół nie wolno sumować — liczy się wyłącznie najwyższy ukończony etap nauki potwierdzony świadectwem lub dyplomem.',
        ],
        bullets: [
          'Zasadnicza szkoła zawodowa lub branżowa I stopnia – 3 lata (nie więcej niż przewidziany programem czas trwania nauki).',
          'Średnia szkoła zawodowa (technikum) – 5 lat.',
          'Średnia szkoła ogólnokształcąca (liceum) – 4 lata.',
          'Szkoła policealna – 6 lat.',
          'Szkoła wyższa (licencjat, inżynier, magister) – 8 lat.',
        ],
      },
      {
        heading: 'Praca w trakcie studiów – co się bardziej opłaca?',
        paragraphs: [
          'Częsty błąd polega na dodawaniu do 8 lat za studia także lat przepracowanych na umowie o pracę w trakcie studiów. Przepisy mówią jasno: jeżeli w tym samym czasie studiowałeś i pracowałeś, okresy te nie sumują się podwójnie. Wybiera się wariant korzystniejszy dla pracownika.',
          'W praktyce osoba po studiach wyższych, która dodatkowo przepracowała po obronie dyplomu 2 pełne lata na etacie, osiąga próg 10 lat i zyskuje prawo do 26 dni urlopu. Jeśli w trakcie roku kalendarzowego przekraczasz 10 lat stażu, pracodawca udziela Ci urlopu uzupełniającego (dodatkowe 6 dni).',
        ],
      },
      {
        heading: 'Urlop na część etatu i przy zatrudnieniu w trakcie roku',
        paragraphs: [
          'Gdy pracujesz na niepełny etat, np. 1/2 lub 3/4 etatu, wymiar urlopu obniża się proporcjonalnie do etatu. Niepełny dzień urlopu zawsze zaokrągla się w górę do pełnego dnia. Przykładowo 1/2 etatu przy bazie 26 dni daje 13 dni urlopu, a 3/4 etatu przy bazie 26 dni to 19,5 dnia, co po zaokrągleniu daje 20 dni.',
          'Podobna zasada działa przy zmianie pracodawcy w trakcie roku: za każdy rozpoczęty miesiąc pracy u nowego pracodawcy przysługuje 1/12 rocznego wymiaru urlopu, również z zaokrągleniem w górę do pełnego dnia. Pamiętaj jedynie, że łączny urlop u wszystkich pracodawców w jednym roku nie może przekroczyć przysługującej Ci rocznej normy (20 albo 26 dni).',
        ],
      },
    ],
  },
  {
    slug: 'jak-obliczyc-okres-wypowiedzenia',
    title: 'Jak obliczyć okres wypowiedzenia umowy o pracę?',
    excerpt:
      'Poznaj dokładne zasady liczenia 2 tygodni, 1 miesiąca oraz 3 miesięcy wypowiedzenia. Dowiedz się, dlaczego data złożenia pisma ma kluczowe znaczenie.',
    publishedAt: '2027-01-12',
    readTimeMinutes: 5,
    category: 'Praca i urlop',
    relatedToolSlug: 'kalkulator-okresu-wypowiedzenia',
    relatedToolLabel: 'Oblicz datę końca umowy',
    secondaryLink: { href: '/wypowiedzenie-umowy', label: 'Wygeneruj pismo wypowiedzenia' },
    sections: [
      {
        heading: 'Od czego zależy długość okresu wypowiedzenia?',
        paragraphs: [
          'Przy umowie o pracę na czas określony i na czas nieokreślony długość okresu wypowiedzenia zależy wyłącznie od łącznego stażu pracy u tego konkretnego pracodawcy (art. 36 § 1 Kodeksu pracy). Nie ma tu znaczenia wcześniejsze zatrudnienie w innych firmach ani ukończone studia.',
          'Co istotne, sumuje się wszystkie okresy zatrudnienia u danego pracodawcy — nawet jeśli między poszczególnymi umowami występowały przerwy lub wcześniej pracowałeś na umowie na okres próbny.',
        ],
        bullets: [
          'Staż u pracodawcy krótszy niż 6 miesięcy → okres wypowiedzenia wynosi 2 tygodnie.',
          'Staż od 6 miesięcy do mniej niż 3 lat → okres wypowiedzenia wynosi 1 miesiąc.',
          'Staż co najmniej 3 lata → okres wypowiedzenia wynosi 3 miesiące.',
        ],
      },
      {
        heading: 'Zasada soboty oraz końca miesiąca',
        paragraphs: [
          'Kodeks pracy precyzyjnie wskazuje, kiedy kończy się bieg wypowiedzenia (art. 30 § 2¹ KP). Okres liczony w tygodniach (1 tydzień lub 2 tygodnie) zawsze kończy się w sobotę. Pełne tygodnie zaczyna się liczyć od niedzieli następującej po dniu doręczenia wypowiedzenia.',
          'Z kolei okres wypowiedzenia liczony w miesiącach (1 miesiąc lub 3 miesiące) rozpoczyna bieg pierwszego dnia miesiąca następującego po miesiącu, w którym druga strona otrzymała oświadczenie, i kończy się w ostatni dzień odpowiednio pierwszego albo trzeciego miesiąca.',
        ],
      },
      {
        heading: 'Praktyczny przykład – dlaczego data złożenia pisma robi różnicę',
        paragraphs: [
          'Wyobraź sobie, że masz miesięczny okres wypowiedzenia. Jeśli złożysz pismo pracodawcy 31 marca, bieg wypowiedzenia ruszy 1 kwietnia, a umowa rozwiąże się 30 kwietnia. Jeżeli jednak spóźnisz się o jeden dzień i złożysz wypowiedzenie 1 kwietnia, okres zacznie biec dopiero 1 maja i zakończy się 31 maja — pracujesz więc niemal dwa miesiące.',
          'W przypadku 2-tygodniowego wypowiedzenia, jeśli wręczysz pismo w piątek, sobota kolejnego dnia nie liczy się jeszcze jako koniec pierwszego tygodnia — pełne dwa tygodnie upłyną dopiero w trzecią sobotę od piątku (czyli po 15 dniach). Jeśli natomiast zależy Ci na szybszym odejściu, zawsze możesz zaproponować rozwiązanie umowy za porozumieniem stron.',
        ],
      },
      {
        heading: 'Umowa na okres próbny – odrębne progi',
        paragraphs: [
          'Dla umowy na okres próbny okresy wypowiedzenia są krótsze i zależą od czasu, na jaki zawarto umowę próbną: do 2 tygodni jest to 3 dni robocze, powyżej 2 tygodni (np. 1 lub 2 miesiące) – 1 tydzień, a przy 3-miesięcznej umowie próbnej – 2 tygodnie.',
        ],
      },
    ],
  },
  {
    slug: 'dlugie-weekendy-2027-jak-wziac-mniej-urlopu',
    title: 'Długie weekendy 2027 – jak wziąć mniej urlopu i odpocząć dłużej',
    excerpt:
      'Kalendarz na 2027 rok ma dwa święta w sobotę oraz wolną Wigilię w piątek. Zobacz, jak zaplanować urlop, by zamienić 3–4 dni wolnego w 9 lub 10 dni przerwy.',
    publishedAt: '2027-01-19',
    readTimeMinutes: 5,
    category: 'Daty i czas',
    relatedToolSlug: 'dlugie-weekendy-2027',
    relatedToolLabel: 'Otwórz planer długich weekendów 2027',
    secondaryLink: { href: '/dni-wolne-od-pracy-2027', label: 'Pełna lista świąt 2027' },
    sections: [
      {
        heading: 'Dlaczego kalendarz 2027 roku jest wyjątkowo korzystny?',
        paragraphs: [
          'W 2027 roku w Polsce przypada 14 dni ustawowo wolnych od pracy, wliczając wolną Wigilię 24 grudnia. Co najważniejsze dla planowania urlopów, aż dwa święta wypadają w sobotę: 1 maja (Święto Pracy) oraz 25 grudnia (Pierwszy dzień Bożego Narodzenia).',
          'Zgodnie z art. 130 § 2 Kodeksu pracy każde święto przypadające w inny dzień niż niedziela obniża wymiar czasu pracy o 8 godzin. W praktyce oznacza to, że pracodawca ma obowiązek oddać pracownikom na etacie dodatkowy dzień wolny za 1 maja i za 25 grudnia w ramach danego okresu rozliczeniowego.',
        ],
      },
      {
        heading: 'Styczeń i Wielkanoc – mocne otwarcie roku',
        paragraphs: [
          'Już na samym początku 2027 roku Nowy Rok (1 stycznia) wypada w piątek, a Święto Trzech Króli (6 stycznia) w środę. Dobierając 4 dni urlopu (4–5 oraz 7–8 stycznia), zyskujesz aż 10 dni odpoczynku od 1 do 10 stycznia.',
          'Wiosną Wielkanoc przypada wcześnie — 28 marca (niedziela) i 29 marca (poniedziałek). Jeśli wypiszesz wniosek na 4 dni po świętach (30 marca – 2 kwietnia), odpoczniesz przez 9 dni z rzędu.',
        ],
      },
      {
        heading: 'Majówka 2027: 9 dni wolnego za zaledwie 3 dni urlopu',
        paragraphs: [
          'Największą okazją w 2027 roku jest przełom kwietnia i maja. 1 maja wypada w sobotę (za co przysługuje odbiór dnia wolnego), a 3 maja w poniedziałek. Jeśli w swojej firmie odbierzesz dzień za 1 maja w piątek 7 maja, wystarczy wziąć 3 dni urlopu (4, 5 i 6 maja), aby mieć pełne 9 dni wolnego od 1 do 9 maja.',
        ],
        bullets: [
          'Boże Ciało (27 maja, czwartek) – 1 dzień urlopu w piątek 28 maja = 4 dni wolnego.',
          '15 sierpnia (niedziela) – wypada w niedzielę, więc nie daje dodatkowego dnia do odbioru.',
          'Wszystkich Świętych (1 listopada, poniedziałek) – 3 dni wolnego bez brania urlopu.',
          'Święto Niepodległości (11 listopada, czwartek) – 1 dzień urlopu 12 listopada = 4 dni wolnego.',
        ],
      },
      {
        heading: 'Grudzień 2027 z wolną Wigilią i sobotą świąteczną',
        paragraphs: [
          'W 2027 roku Wigilia 24 grudnia przypada w piątek, a Pierwszy dzień Świąt 25 grudnia w sobotę. Dzięki temu pracownicy zyskują jeszcze jeden dzień wolny do odbioru za sobotę 25 grudnia. Wykorzystując go między świętami a Sylwestrem wraz z 4 dniami urlopu, można zaplanować 10-dniową przerwę świąteczno-noworoczną aż do 2 stycznia 2028 r.',
        ],
      },
    ],
  },
  {
    slug: 'jak-napisac-wypowiedzenie-umowy-o-prace',
    title: 'Jak napisać wypowiedzenie umowy o pracę krok po kroku?',
    excerpt:
      'Co musi zawierać poprawne wypowiedzenie umowy o pracę, czy trzeba podawać powód i jak bezpiecznie dostarczyć dokument pracodawcy.',
    publishedAt: '2027-01-26',
    readTimeMinutes: 5,
    category: 'Dokumenty',
    relatedToolSlug: 'wypowiedzenie-umowy',
    relatedToolLabel: 'Otwórz generator wypowiedzenia',
    secondaryLink: { href: '/kalkulator-okresu-wypowiedzenia', label: 'Sprawdź okres wypowiedzenia' },
    sections: [
      {
        heading: 'Forma pisemna to podstawa',
        paragraphs: [
          'Zgodnie z Kodeksem pracy oświadczenie każdej ze stron o wypowiedzeniu lub rozwiązaniu umowy o pracę powinno nastąpić na piśmie. Wysyłanie wypowiedzenia zwykłym e-mailem lub SMS-em bywa źródłem sporów (chyba że dysponujesz kwalifikowanym podpisem elektronicznym równoważnym formie pisemnej). Najpewniejszą metodą pozostaje własnoręcznie podpisany dokument w dwóch egzemplarzach.',
        ],
      },
      {
        heading: 'Niezbędne elementy wypowiedzenia składanego przez pracownika',
        paragraphs: [
          'Dokument nie musi być rozbudowany ani zawierać uzasadnienia — pracownik, w przeciwieństwie do pracodawcy przy umowie na czas nieokreślony czy określony, nie ma obowiązku wskazywania przyczyny rezygnacji.',
        ],
        bullets: [
          'Miejscowość i data sporządzenia pisma.',
          'Dane pracownika (imię, nazwisko, adres) oraz dane pracodawcy.',
          'Wyraźny tytuł i oświadczenie o wypowiedzeniu umowy o pracę z podaniem daty jej zawarcia.',
          'Wskazanie długości okresu wypowiedzenia (2 tygodnie, 1 miesiąc lub 3 miesiące) oraz daty rozwiązania umowy.',
          'Własnoręczny, czytelny podpis pracownika oraz miejsce na potwierdzenie odbioru przez pracodawcę.',
        ],
      },
      {
        heading: 'Wypowiedzenie czy porozumienie stron – co wybrać?',
        paragraphs: [
          'Wypowiedzenie jest czynnością jednostronną. Oznacza to, że pracodawca nie musi wyrażać na nie zgody — liczy się sam fakt skutecznego doręczenia dokumentu. Umowa wygasa po upływie ustawowego okresu wypowiedzenia.',
          'Jeśli jednak masz już nową ofertę pracy i chcesz odejść szybciej (lub wręcz przeciwnie — przedłużyć nieco termin), możesz złożyć wniosek o rozwiązanie umowy za porozumieniem stron. Wtedy wskazujecie dowolną, wspólnie zaakceptowaną datę ustania zatrudnienia. Pamiętaj tylko, że druga strona musi wyrazić zgodę na porozumienie.',
        ],
      },
      {
        heading: 'Jak bezpiecznie wręczyć dokument?',
        paragraphs: [
          'Wydrukuj dwa identyczne egzemplarze. Jeden przekaż bezpośrednio przełożonemu lub do działu kadr, a na drugim poproś o adnotację „Otrzymałem dnia…” wraz z datą i podpisem. Jeśli pracujesz w pełni zdalnie, wyślij podpisany dokument listem poleconym za zwrotnym potwierdzeniem odbioru — bieg okresu wypowiedzenia rusza w dniu doręczenia przesyłki.',
        ],
      },
    ],
  },
  {
    slug: 'jak-wystawic-fakture-krok-po-kroku',
    title: 'Jak wystawić fakturę krok po kroku w 2027 roku (VAT i bez VAT)',
    excerpt:
      'Lista obowiązkowych danych na fakturze, zasady numeracji, terminy płatności oraz różnice między fakturą VAT a fakturą podatnika zwolnionego.',
    publishedAt: '2027-02-02',
    readTimeMinutes: 6,
    category: 'Dokumenty',
    relatedToolSlug: 'generator-faktur',
    relatedToolLabel: 'Wystaw fakturę PDF za darmo',
    secondaryLink: { href: '/kalkulator-vat', label: 'Przelicz kwoty w kalkulatorze VAT' },
    sections: [
      {
        heading: 'Kto może i kiedy musi wystawić fakturę?',
        paragraphs: [
          'Fakturę wystawia przedsiębiorca (zarówno czynny podatnik VAT, jak i podmiot korzystający ze zwolnienia z VAT, a także osoby prowadzące działalność nierejestrowaną na żądanie kupującego). W relacjach między firmami (B2B) wystawienie faktury jest obowiązkowe. Przy sprzedaży na rzecz osoby prywatnej fakturę wystawia się na wyraźne żądanie klienta zgłoszone w odpowiednim terminie.',
        ],
      },
      {
        heading: 'Obowiązkowe elementy faktury w Polsce',
        paragraphs: [
          'Aby dokument był poprawny pod względem księgowym i podatkowym, powinien zawierać komplet podstawowych informacji określonych w ustawie o podatku od towarów i usług:',
        ],
        bullets: [
          'Kolejny numer faktury pozwalający jednoznacznie ją zidentyfikować (np. FV/2027/02/01).',
          'Datę wystawienia oraz datę dokonania dostawy towaru lub wykonania usługi (o ile różni się od daty wystawienia).',
          'Pełne nazwy (lub imiona i nazwiska), adresy oraz numery NIP sprzedawcy i nabywcy (dla osoby prywatnej NIP nie jest wymagany).',
          'Nazwę towaru lub usługi, jednostkę miary, ilość, cenę jednostkową netto oraz wartość sprzedaży.',
          'Stawkę podatku VAT (23%, 8%, 5%, 0%), sumę wartości sprzedaży netto, kwotę podatku oraz kwotę należności ogółem brutto.',
        ],
      },
      {
        heading: 'Faktura bez VAT – o czym trzeba pamiętać?',
        paragraphs: [
          'Jeżeli korzystasz ze zwolnienia podmiotowego z VAT (np. z uwagi na nieprzekroczenie ustawowego limitu obrotu w roku) lub ze zwolnienia przedmiotowego, wystawiasz zwykłą fakturę bez doliczania podatku VAT. W takim przypadku zamiast stawki 23% należy wpisać odpowiednią adnotację ze wskazaniem przepisu prawa, np. „Zwolnienie podmiotowe na podstawie art. 113 ust. 1 ustawy o VAT”.',
        ],
      },
      {
        heading: 'Dobre praktyki przy wystawianiu i wysyłce faktur',
        paragraphs: [
          'Zawsze sprawdź poprawność numeru NIP kontrahenta przed wysłaniem dokumentu oraz upewnij się, że numer rachunku bankowego na fakturze jest aktualny i znajduje się na tzw. białej liście podatników VAT (w przypadku czynnych podatników VAT przy większych transakcjach). Zachowaj ciągłość numeracji w ramach miesiąca lub roku i przechowuj kopie wystawionych faktur w formacie PDF przez ustawowy okres archiwizacji.',
        ],
      },
    ],
  },
  {
    slug: 'jak-napisac-cv-w-2027-roku',
    title: 'Jak napisać CV w 2027 roku, żeby przejść wstępną rekrutację?',
    excerpt:
      'Praktyczny poradnik pisania nowoczesnego CV: czytelna struktura pod systemy ATS, konkretne osiągnięcia, podsumowanie zawodowe oraz aktualna klauzula RODO.',
    publishedAt: '2027-02-09',
    readTimeMinutes: 5,
    category: 'Dokumenty',
    relatedToolSlug: 'kreator-cv',
    relatedToolLabel: 'Stwórz CV w darmowym kreatorze PDF',
    secondaryLink: { href: '/licznik-znakow', label: 'Sprawdź długość tekstu w liczniku' },
    sections: [
      {
        heading: 'Zasada 6 sekund i systemy ATS',
        paragraphs: [
          'Rekruter przegląda nowe CV średnio przez kilkanaście sekund, a w większych firmach dokument najpierw trafia do systemu ATS (Applicant Tracking System), który analizuje słowa kluczowe i strukturę treści. Dlatego najgorszym błędem są przekombinowane szablony z wieloma wykresami, ikonkami zastępującymi tekst czy nieczytelnymi kolumnami.',
          'Zamiast ozdobników postaw na prosty, logiczny układ w formacie PDF z wyraźnymi nagłówkami: Dane kontaktowe, Podsumowanie zawodowe, Doświadczenie, Wykształcenie, Umiejętności i Języki.',
        ],
      },
      {
        heading: 'Napisz mocne podsumowanie zawodowe na górze strony',
        paragraphs: [
          'Krótkie 2–4 zdania pod imieniem i nazwiskiem to najważniejsza część życiorysu. Zamiast ogólnych haseł typu „jestem osobą komunikatywną i ambitną”, napisz konkretnie: kim jesteś zawodowo, ile masz lat doświadczenia, w czym się specjalizujesz i jakiego stanowiska szukasz.',
        ],
      },
      {
        heading: 'Opisuj rezultaty, nie tylko listę obowiązków',
        paragraphs: [
          'W sekcji doświadczenia zawodowego zachowaj odwróconą chronologię (od najnowszego miejsca pracy). Zamiast przepisywać ogłoszenie o pracę, używaj krótkich wypunktowań i liczb pokazujących Twój realny wpływ:',
        ],
        bullets: [
          'Zamiast „Obsługa klienta” napisz: „Obsługa ok. 40 zapytań dziennie z oceną satysfakcji na poziomie 96%”.',
          'Zamiast „Prowadzenie kampanii reklamowych” napisz: „Optymalizacja kampanii Google Ads, która obniżyła koszt pozyskania leada o 18%”.',
          'Dopasuj umiejętności techniczne i narzędzia do słów kluczowych użytych w ogłoszeniu o pracę.',
        ],
      },
      {
        heading: 'Czy zdjęcie i klauzula RODO są obowiązkowe?',
        paragraphs: [
          'Zdjęcie w CV w Polsce nie jest obowiązkowe — jeśli je dodajesz, zadbaj o neutralne tło i biznesowy lub smart-casualowy wygląd. Natomiast klauzula zgody na przetwarzanie danych osobowych w stopce nadal bywa wymagana przez wielu pracodawców, zwłaszcza gdy aplikujesz do agencji rekrutacyjnych lub na przyszłe projekty. Warto zostawić zwięzłą, aktualną formułę z odniesieniem do RODO.',
        ],
      },
    ],
  },
  {
    slug: 'dni-robocze-2027-swieta-w-sobote',
    title: 'Dni robocze w 2027 roku i święta wypadające w sobotę – co mówi Kodeks pracy?',
    excerpt:
      'Sprawdź, ile jest dni roboczych w poszczególnych miesiącach 2027 roku i jakie prawa przysługują pracownikowi za 1 maja oraz 25 grudnia w sobotę.',
    publishedAt: '2027-02-16',
    readTimeMinutes: 5,
    category: 'Daty i czas',
    relatedToolSlug: 'kalkulator-dni-roboczych',
    relatedToolLabel: 'Policz dni robocze w wybranym okresie',
    secondaryLink: { href: '/dni-wolne-od-pracy-2027', label: 'Kalendarz świąt 2027' },
    sections: [
      {
        heading: 'Jak oblicza się wymiar czasu pracy w miesiącu?',
        paragraphs: [
          'Zgodnie z art. 130 Kodeksu pracy wymiar czasu pracy w okresie rozliczeniowym wyznacza się w trzech krokach: najpierw mnożysz 40 godzin przez liczbę pełnych tygodni w miesiącu, następnie dodajesz po 8 godzin za każdy dzień pozostały do końca okresu przypadający od poniedziałku do piątku, a na koniec odejmujesz po 8 godzin za każde święto wypadające w dniu innym niż niedziela.',
          'Ten prosty mechanizm sprawia, że święto przypadające w sobotę obniża normę godzinową dokładnie tak samo, jak święto wypadające w środę czy czwartek.',
        ],
      },
      {
        heading: 'Dwie świąteczne soboty w 2027 roku',
        paragraphs: [
          'W 2027 roku dokładnie dwa ustawowe święta wypadają w sobotę: 1 maja (Święto Pracy) oraz 25 grudnia (Boże Narodzenie). Dla osób zatrudnionych na umowę o pracę w podstawowym systemie (pn–pt) oznacza to prawo do dwóch dodatkowych dni wolnych od pracy.',
        ],
        bullets: [
          'Pracodawca ma obowiązek wyznaczyć inny dzień wolny w tym samym okresie rozliczeniowym (najczęściej w miesiącu, w którym wypadło święto, przy miesięcznym okresie rozliczeniowym).',
          'Dzień wolny za święto w sobotę nie pomniejsza Twojego urlopu wypoczynkowego.',
          'Za święta przypadające w niedzielę (w 2027 r. są to Wielkanoc, Zielone Świątki, 15 sierpnia i 26 grudnia) dodatkowy dzień wolny nie przysługuje.',
        ],
      },
      {
        heading: 'Wigilia 24 grudnia jako dzień ustawowo wolny',
        paragraphs: [
          'Od 2025 roku Wigilia Bożego Narodzenia (24 grudnia) jest w Polsce pełnoprawnym dniem ustawowo wolnym od pracy. W 2027 roku 24 grudnia wypada w piątek, co dodatkowo zmniejsza liczbę dni roboczych w grudniu i ułatwia zaplanowanie dłuższego odpoczynku na koniec roku.',
        ],
      },
      {
        heading: 'Kiedy przydaje się kalkulator dni roboczych?',
        paragraphs: [
          'Dokładna liczba dni roboczych jest potrzebna nie tylko w kadrach i księgowości przy rozliczaniu pensji czy zasiłków. Korzystają z niej także osoby rozliczające umowy B2B na stawce dziennej (MD), kierownicy projektów wyznaczający terminy realizacji zadań oraz pracownicy planujący urlop tak, by nie marnować dni urlopowych na święta.',
        ],
      },
    ],
  },
  {
    slug: 'jak-obliczyc-vat-netto-i-brutto',
    title: 'Jak obliczyć VAT netto i brutto? Proste wzory i najczęstsze stawki',
    excerpt:
      'Dowiedz się, jak szybko przejść z kwoty netto na brutto i odwrotnie, dlaczego 23% z kwoty brutto to nie jest podatek VAT oraz jakie stawki obowiązują w Polsce.',
    publishedAt: '2027-02-23',
    readTimeMinutes: 5,
    category: 'Narzędzia',
    relatedToolSlug: 'kalkulator-vat',
    relatedToolLabel: 'Użyj kalkulatora VAT netto/brutto',
    secondaryLink: { href: '/generator-faktur', label: 'Przejdź do generatora faktur' },
    sections: [
      {
        heading: 'Czym różni się kwota netto od kwoty brutto?',
        paragraphs: [
          'Kwota netto to wartość towaru lub usługi bez podatku od towarów i usług (VAT). To właśnie ona stanowi faktyczny przychód sprzedawcy będącego czynnym podatnikiem VAT. Kwota brutto to cena powiększona o podatek VAT — czyli kwota, którą finalnie płaci konsument w sklepie lub przedsiębiorca na podstawie faktury.',
        ],
      },
      {
        heading: 'Jak doliczyć VAT (Netto → Brutto)?',
        paragraphs: [
          'Przeliczenie z netto na brutto jest intuicyjne. Wystarczy pomnożyć kwotę netto przez współczynnik odpowiadający danej stawce podatku:',
        ],
        bullets: [
          'Stawka 23%: Brutto = Netto × 1,23 (np. 1000 zł netto = 1230 zł brutto, VAT = 230 zł).',
          'Stawka 8%: Brutto = Netto × 1,08 (np. 1000 zł netto = 1080 zł brutto, VAT = 80 zł).',
          'Stawka 5%: Brutto = Netto × 1,05 (np. 1000 zł netto = 1050 zł brutto, VAT = 50 zł).',
          'Stawka 0%: Brutto = Netto (podatek VAT wynosi 0 zł).',
        ],
      },
      {
        heading: 'Najczęstszy błąd przy liczeniu Netto z Brutto',
        paragraphs: [
          'Bardzo częstą pomyłką jest odejmowanie 23% bezpośrednio od kwoty brutto. Jeśli coś kosztuje 123 zł brutto i odejmiesz 23% ze 123 zł (czyli 28,29 zł), otrzymasz 94,71 zł — co jest błędem, bo 23% liczy się od kwoty netto, a nie brutto!',
          'Prawidłowy wzór w drugą stronę to dzielenie: Netto = Brutto ÷ 1,23 (dla 23% VAT). W naszym przykładzie 123 zł ÷ 1,23 daje równo 100 zł netto i 23 zł podatku VAT. Dla stawki 8% dzielisz brutto przez 1,08, a dla 5% przez 1,05.',
        ],
      },
      {
        heading: 'Zaokrąglenia groszowe na fakturach',
        paragraphs: [
          'W praktyce księgowej wszystkie kwoty na fakturze podaje się z dokładnością do dwóch miejsc po przecinku (do pełnych groszy), stosując klasyczne zaokrąglenie matematyczne (końcówka od 0,5 grosza w górę). Przy większej liczbie pozycji warto korzystać z kalkulatora VAT lub generatora faktur, który pilnuje spójności sumy netto + VAT = brutto.',
        ],
      },
    ],
  },
  {
    slug: 'placa-minimalna-2027-kalkulator-brutto-netto',
    title: 'Płaca minimalna 2027 i kalkulator brutto–netto – ile dostaniesz na rękę?',
    excerpt:
      'Od 1 stycznia 2027 roku minimalna krajowa w Polsce rośnie do 4 950 zł brutto (32,30 zł/h na zleceniu). Sprawdź dokładne wyliczenie netto, ZUS oraz koszt pracodawcy.',
    publishedAt: '2027-01-02',
    readTimeMinutes: 5,
    category: 'Praca i urlop',
    relatedToolSlug: 'kalkulator-wynagrodzen-2027',
    relatedToolLabel: 'Policz pensję brutto–netto 2027',
    secondaryLink: { href: '/kalkulator-urlopu-wypoczynkowego', label: 'Sprawdź wymiar urlopu' },
    sections: [
      {
        heading: 'Nowe stawki minimalne w Polsce od 1 stycznia 2027 roku',
        paragraphs: [
          'Od początku 2027 roku minimalne wynagrodzenie za pracę na pełny etat wynosi 4 950,00 zł brutto. Minimalna stawka godzinowa dla umów zlecenia i świadczenia usług wzrosła natomiast do 32,30 zł brutto za godzinę.',
          'Dla pracownika powyżej 26. roku życia ze złożonym formularzem PIT-2, podstawowymi kosztami uzyskania przychodu (250 zł) i bez PPK oznacza to wypłatę na rękę na poziomie ok. 3 703,93 zł netto.',
        ],
      },
      {
        heading: 'Co dokładnie jest potrącane z kwoty brutto na umowie o pracę?',
        paragraphs: [
          'Z wynagrodzenia brutto w pierwszej kolejności odlicza się składki na ubezpieczenia społeczne ZUS finansowane przez pracownika (łącznie 13,71%): emerytalną (9,76%), rentową (1,50%) oraz chorobową (2,45%). Od pomniejszonej podstawy oblicza się następnie 9% składki zdrowotnej.',
          'Kolejnym krokiem jest wyliczenie zaliczki na podatek dochodowy PIT (12% w pierwszym progu do 120 000 zł rocznie), pomniejszonej przy złożonym PIT-2 o 300 zł miesięcznie. Jeśli masz mniej niż 26 lat, korzystasz z ulgi dla młodych i nie płacisz PIT aż do limitu 85 528 zł przychodu rocznie.',
        ],
      },
      {
        heading: 'Umowa zlecenie a minimalna stawka 32,30 zł/h',
        paragraphs: [
          'Na umowie zlecenie stawka netto zależy od Twojego statusu ubezpieczeniowego. Student lub uczeń do 26. roku życia otrzymuje pełne 32,30 zł netto za każdą przepracowaną godzinę (zero ZUS i zero PIT). Osoba niebędąca studentem opłaca standardowe składki emerytalno-rentowe i zdrowotną, a składka chorobowa (2,45%) pozostaje dobrowolna.',
        ],
      },
    ],
  },
  {
    slug: 'ekwiwalent-za-urlop-2027-wspolczynnik',
    title: 'Ekwiwalent za niewykorzystany urlop 2027 – współczynnik i wzór obliczeń',
    excerpt:
      'Rozwiązujesz umowę o pracę w 2027 roku i zostały Ci niewykorzystane dni urlopu? Zobacz, jak wyliczyć współczynnik urlopowy 2027 oraz kwotę należnego ekwiwalentu.',
    publishedAt: '2027-01-08',
    readTimeMinutes: 4,
    category: 'Praca i urlop',
    relatedToolSlug: 'kalkulator-ekwiwalentu-za-urlop',
    relatedToolLabel: 'Oblicz ekwiwalent za urlop 2027',
    secondaryLink: { href: '/wypowiedzenie-umowy', label: 'Generator wypowiedzenia' },
    sections: [
      {
        heading: 'Kiedy pracodawca wypłaca ekwiwalent pieniężny za urlop?',
        paragraphs: [
          'Zgodnie z art. 171 Kodeksu pracy ekwiwalent za niewykorzystany urlop wypoczynkowy przysługuje wyłącznie w przypadku rozwiązania lub wygaśnięcia stosunku pracy. Dopóki pozostajesz zatrudniony, urlop powinien być wykorzystany w naturze — nie można zamienić go na gotówkę na podstawie porozumienia z pracodawcą.',
        ],
      },
      {
        heading: 'Jak wylicza się współczynnik urlopowy na 2027 rok?',
        paragraphs: [
          'Współczynnik ekwiwalentowy ustala się co roku odrębnie. Od łącznej liczby dni w roku kalendarzowym (365 dni w 2027 r.) odejmuje się wszystkie niedziele, święta ustawowo wolne od pracy przypadające w dni inne niż niedziela oraz dni wolne wynikające z pięciodniowego tygodnia pracy, a wynik dzieli się przez 12.',
          'Dla osób zatrudnionych na niepełny etat (np. 1/2 lub 3/4 etatu) współczynnik zmniejsza się proporcjonalnie do wymiaru etatu.',
        ],
      },
      {
        heading: 'Wzór na wysokość ekwiwalentu za 1 dzień i 1 godzinę',
        paragraphs: [
          'Aby uzyskać stawkę za 1 dzień urlopu, podziel swoje miesięczne wynagrodzenie brutto przez aktualny współczynnik urlopowy. Następnie wynik podziel przez 8 godzin (norma dobowa) i pomnóż przez liczbę niewykorzystanych godzin urlopu — otrzymasz kwotę brutto, od której pracodawca odprowadzi standardowe składki ZUS i zaliczkę PIT.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
