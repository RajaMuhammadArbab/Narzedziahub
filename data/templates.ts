export interface TemplateField {
  key: string;
  label: string;
  defaultValue: string;
  multiline?: boolean;
}

export interface DocumentTemplate {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  explanation: string;
  fields: TemplateField[];
  templateBody: string;
}

export function renderTemplateText(
  templateBody: string,
  values: Record<string, string>
): string {
  return templateBody.replace(/\{\{(\w+)\}\}/g, (_, key: string) => values[key] ?? '');
}

export const DOCUMENT_TEMPLATES: DocumentTemplate[] = [
  {
    slug: 'podanie-o-urlop',
    title: 'Podanie o urlop wypoczynkowy – wzór do pobrania',
    shortTitle: 'Podanie o urlop',
    description:
      'Gotowy wniosek o urlop wypoczynkowy lub na żądanie dla pracownika na umowie o pracę. Wypełnij daty, skopiuj lub pobierz PDF.',
    explanation:
      'Wniosek urlopowy składa się pracodawcy przed planowanym terminem wypoczynku (z wyłączeniem urlopu na żądanie zgłaszanego najpóźniej w dniu rozpoczęcia urlopu). Wpisz dokładny zakres dat oraz liczbę dni roboczych urlopu.',
    fields: [
      { key: 'miejscowosc', label: 'Miejscowość', defaultValue: 'Warszawa' },
      { key: 'data', label: 'Data złożenia wniosku', defaultValue: '10.05.2027' },
      { key: 'imieNazwisko', label: 'Imię i nazwisko pracownika', defaultValue: 'Jan Kowalski' },
      { key: 'stanowisko', label: 'Stanowisko / Dział', defaultValue: 'Specjalista ds. obsługi klienta' },
      { key: 'pracodawca', label: 'Nazwa pracodawcy', defaultValue: 'Firma ABC Sp. z o.o.' },
      { key: 'rodzajUrlopu', label: 'Rodzaj urlopu', defaultValue: 'urlopu wypoczynkowego' },
      { key: 'dataOd', label: 'Urlop od dnia', defaultValue: '01.07.2027' },
      { key: 'dataDo', label: 'Urlop do dnia', defaultValue: '14.07.2027' },
      { key: 'liczbaDni', label: 'Liczba dni roboczych', defaultValue: '10' },
      { key: 'zastepstwo', label: 'Osoba zastępująca (opcjonalnie)', defaultValue: 'Anna Nowak' },
    ],
    templateBody: `{{miejscowosc}}, {{data}} r.

{{imieNazwisko}}
{{stanowisko}}

Do:
{{pracodawca}}

WNIOSEK O UDZIELENIE URLOPU

Zwracam się z uprzejmą prośbą o udzielenie mi {{rodzajUrlopu}} w wymiarze {{liczbaDni}} dni roboczych w okresie od dnia {{dataOd}} r. do dnia {{dataDo}} r. włącznie.

W trakcie mojej nieobecności obowiązki służbowe przejmie: {{zastepstwo}}.


....................................................
(czytelny podpis pracownika)


Wyrażam zgodę na udzielenie urlopu we wskazanym terminie:

....................................................
(data i podpis pracodawcy / przełożonego)`,
  },
  {
    slug: 'pelnomocnictwo',
    title: 'Pełnomocnictwo ogólne i szczegółowe – wzór PDF',
    shortTitle: 'Pełnomocnictwo',
    description:
      'Uniwersalny wzór pełnomocnictwa do reprezentowania przed urzędami, bankiem lub kontrahentem. Wypełnij dane mocodawcy i pełnomocnika.',
    explanation:
      'Pełnomocnictwo upoważnia wskazaną osobę do działania w Twoim imieniu w określonym zakresie (np. załatwienia spraw urzędowych, podpisania dokumentów lub odbioru korespondencji). Pamiętaj, że pełnomocnictwo w urzędzie może podlegać opłacie skarbowej (z wyjątkiem najbliższej rodziny).',
    fields: [
      { key: 'miejscowosc', label: 'Miejscowość', defaultValue: 'Kraków' },
      { key: 'data', label: 'Data wystawienia', defaultValue: '12.05.2027' },
      { key: 'mocodawca', label: 'Imię i nazwisko mocodawcy', defaultValue: 'Anna Nowak' },
      { key: 'mocodawcaAdres', label: 'Adres mocodawcy', defaultValue: 'ul. Słoneczna 8, 30-001 Kraków' },
      { key: 'mocodawcaPesel', label: 'PESEL lub nr dowodu mocodawcy', defaultValue: '88041200000' },
      { key: 'pelnomocnik', label: 'Imię i nazwisko pełnomocnika', defaultValue: 'Marek Nowak' },
      { key: 'pelnomocnikAdres', label: 'Adres pełnomocnika', defaultValue: 'ul. Słoneczna 8, 30-001 Kraków' },
      { key: 'pelnomocnikPesel', label: 'PESEL lub nr dowodu pełnomocnika', defaultValue: '85090100000' },
      {
        key: 'zakres',
        label: 'Zakres pełnomocnictwa',
        defaultValue:
          'reprezentowania mnie przed urzędami administracji publicznej, składania i odbierania wniosków, oświadczeń oraz dokumentów, a także odbioru korespondencji',
        multiline: true,
      },
    ],
    templateBody: `{{miejscowosc}}, {{data}} r.

PEŁNOMOCNICTWO

Ja, niżej podpisany/a {{mocodawca}}, zamieszkały/a pod adresem: {{mocodawcaAdres}}, legitymujący/a się numerem PESEL / dokumentem tożsamości: {{mocodawcaPesel}},

niniejszym udzielam pełnomocnictwa Panu/Pani {{pelnomocnik}}, zamieszkałemu/ej pod adresem: {{pelnomocnikAdres}}, legitymującemu/ej się numerem PESEL / dokumentem tożsamości: {{pelnomocnikPesel}},

do działania w moim imieniu i na moją rzecz w zakresie:
{{zakres}}.

Pełnomocnictwo niniejsze obejmuje prawo do składania wszelkich niezbędnych oświadczeń woli oraz podpisywania dokumentów związanych z realizacją powyższego zakresu. Pełnomocnictwo obowiązuje do odwołania.


....................................................
(czytelny podpis mocodawcy)`,
  },
  {
    slug: 'oswiadczenie',
    title: 'Oświadczenie uniwersalne – wzór do uzupełnienia',
    shortTitle: 'Oświadczenie',
    description:
      'Prosty, formalny wzór oświadczenia do szkoły, pracy, urzędu lub ubezpieczyciela. Szybka edycja treści i pobranie PDF.',
    explanation:
      'Oświadczenie służy potwierdzeniu określonego stanu faktycznego lub wyrażeniu woli w sprawach prywatnych, zawodowych i urzędowych. Wpisz własną treść i sprawdź poprawność danych identyfikacyjnych.',
    fields: [
      { key: 'miejscowosc', label: 'Miejscowość', defaultValue: 'Gdańsk' },
      { key: 'data', label: 'Data', defaultValue: '14.05.2027' },
      { key: 'imieNazwisko', label: 'Imię i nazwisko składającego', defaultValue: 'Piotr Zieliński' },
      { key: 'adres', label: 'Adres zamieszkania', defaultValue: 'ul. Morska 15, 80-001 Gdańsk' },
      { key: 'identyfikator', label: 'PESEL / nr dokumentu', defaultValue: '91031500000' },
      { key: 'adresat', label: 'Adresat oświadczenia (opcjonalnie)', defaultValue: 'Dział Kadr / Urząd Miasta' },
      {
        key: 'tresc',
        label: 'Treść oświadczenia',
        defaultValue:
          'Oświadczam, że podane przeze mnie dane są prawdziwe i zgodne ze stanem faktycznym na dzień złożenia niniejszego dokumentu.',
        multiline: true,
      },
    ],
    templateBody: `{{miejscowosc}}, {{data}} r.

{{imieNazwisko}}
{{adres}}
PESEL / nr dokumentu: {{identyfikator}}

Dla: {{adresat}}

OŚWIADCZENIE

Ja, niżej podpisany/a {{imieNazwisko}}, niniejszym oświadczam, co następuje:

{{tresc}}

Powyższe oświadczenie składam dobrowolnie, mając pełną świadomość odpowiedzialności za podanie nieprawdziwych informacji.


....................................................
(czytelny podpis)`,
  },
  {
    slug: 'umowa-zlecenie',
    title: 'Umowa zlecenie – prosty wzór z klauzulami',
    shortTitle: 'Umowa zlecenie',
    description:
      'Przejrzysty wzór umowy zlecenia między zleceniodawcą a zleceniobiorcą z określeniem zakresu prac, terminu i wynagrodzenia.',
    explanation:
      'Umowa zlecenie jest umową starannego działania regulowaną przepisami Kodeksu cywilnego. Pamiętaj o zachowaniu minimalnej stawki godzinowej obowiązującej w danym roku oraz o prawidłowym zgłoszeniu umowy do ZUS, jeśli jest wymagane.',
    fields: [
      { key: 'miejscowosc', label: 'Miejscowość', defaultValue: 'Warszawa' },
      { key: 'data', label: 'Data zawarcia umowy', defaultValue: '01.06.2027' },
      { key: 'zleceniodawca', label: 'Zleceniodawca (nazwa, adres, NIP)', defaultValue: 'Firma XYZ Sp. z o.o., ul. Prosta 1, 00-001 Warszawa, NIP: 1234567890' },
      { key: 'zleceniobiorca', label: 'Zleceniobiorca (imię, nazwisko, adres, PESEL)', defaultValue: 'Jan Kowalski, ul. Polna 2, 00-002 Warszawa, PESEL: 95010100000' },
      {
        key: 'przedmiot',
        label: 'Przedmiot zlecenia',
        defaultValue: 'wykonanie prac administracyjno-biurowych oraz wsparcie obsługi klientów',
        multiline: true,
      },
      { key: 'okres', label: 'Okres obowiązywania umowy', defaultValue: 'od 01.06.2027 r. do 31.08.2027 r.' },
      { key: 'wynagrodzenie', label: 'Wynagrodzenie brutto', defaultValue: '4 800,00 zł brutto miesięcznie (nie mniej niż ustawowa stawka godzinowa)' },
      { key: 'terminZaplaty', label: 'Termin płatności', defaultValue: '14 dni od dostarczenia rachunku' },
    ],
    templateBody: `UMOWA ZLECENIE

zawarta w dniu {{data}} r. w {{miejscowosc}} pomiędzy:

{{zleceniodawca}}, zwanym dalej „Zleceniodawcą”,
a
{{zleceniobiorca}}, zwanym dalej „Zleceniobiorcą”.

§ 1. Przedmiot umowy
1. Zleceniodawca powierza, a Zleceniobiorca przyjmuje do wykonania zlecenie polegające na: {{przedmiot}}.
2. Zleceniobiorca zobowiązuje się wykonywać powierzone czynności z należytą starannością.

§ 2. Czas trwania umowy
Umowa zostaje zawarta na czas określony: {{okres}}.

§ 3. Wynagrodzenie i rozliczenie
1. Za prawidłowe wykonanie przedmiotu umowy Zleceniobiorcy przysługuje wynagrodzenie w wysokości: {{wynagrodzenie}}.
2. Zleceniobiorca będzie prowadził ewidencję liczby godzin wykonywania zlecenia i przedstawiał ją Zleceniodawcy przed wypłatą wynagrodzenia.
3. Wynagrodzenie będzie wypłacane przelewem na wskazany rachunek bankowy w terminie {{terminZaplaty}}.

§ 4. Postanowienia końcowe
1. Każda ze stron może wypowiedzieć niniejszą umowę z zachowaniem 7-dniowego okresu wypowiedzenia.
2. W sprawach nieuregulowanych niniejszą umową stosuje się przepisy Kodeksu cywilnego.
3. Umowę sporządzono w dwóch jednobrzmiących egzemplarzach, po jednym dla każdej ze stron.


....................................................          ....................................................
           (Zleceniodawca)                                    (Zleceniobiorca)`,
  },
  {
    slug: 'umowa-najmu',
    title: 'Umowa najmu mieszkania – gotowy wzór',
    shortTitle: 'Umowa najmu',
    description:
      'Kompletny wzór umowy najmu lokalu mieszkalnego zawierający dane stron, opis lokalu, czynsz, kaucję oraz okres wypowiedzenia.',
    explanation:
      'Dobrze spisana umowa najmu chroni interesy zarówno wynajmującego, jak i najemcy. Do umowy warto dołączyć protokół zdawczo-odbiorczy ze stanem liczników i listą wyposażenia.',
    fields: [
      { key: 'miejscowosc', label: 'Miejscowość', defaultValue: 'Poznań' },
      { key: 'data', label: 'Data zawarcia', defaultValue: '01.06.2027' },
      { key: 'wynajmujacy', label: 'Wynajmujący (imię, nazwisko, adres, PESEL)', defaultValue: 'Tomasz Wiśniewski, ul. Lipowa 4, 60-001 Poznań, PESEL: 78050500000' },
      { key: 'najemca', label: 'Najemca (imię, nazwisko, adres, PESEL)', defaultValue: 'Karolina Mazur, ul. Parkowa 7, 60-002 Poznań, PESEL: 97081200000' },
      { key: 'adresLokalu', label: 'Adres wynajmowanego lokalu', defaultValue: 'ul. Św. Marcin 20/12, 61-803 Poznań' },
      { key: 'okres', label: 'Czas trwania najmu', defaultValue: 'czas nieokreślony od dnia 01.06.2027 r.' },
      { key: 'czynsz', label: 'Czynsz najmu miesięcznie', defaultValue: '2 800,00 zł' },
      { key: 'oplaty', label: 'Dodatkowe opłaty', defaultValue: 'czynsz administracyjny oraz media według zużycia (prąd, woda, gaz)' },
      { key: 'kaucja', label: 'Kaucja zwrotna', defaultValue: '2 800,00 zł' },
      { key: 'wypowiedzenie', label: 'Okres wypowiedzenia', defaultValue: '1 miesiąc ze skutkiem na koniec miesiąca kalendarzowego' },
    ],
    templateBody: `UMOWA NAJMU LOKALU MIESZKALNEGO

zawarta w dniu {{data}} r. w {{miejscowosc}} pomiędzy:

{{wynajmujacy}}, zwanym dalej „Wynajmującym”,
a
{{najemca}}, zwanym dalej „Najemcą”.

§ 1. Przedmiot najmu
1. Wynajmujący oddaje Najemcy do używania lokal mieszkalny położony pod adresem: {{adresLokalu}} wraz z wyposażeniem opisanym w protokole zdawczo-odbiorczym.
2. Najemca oświadcza, że zapoznał się ze stanem technicznym lokalu i nie wnosi zastrzeżeń.

§ 2. Czas trwania umowy
Umowa zostaje zawarta na {{okres}}.

§ 3. Czynsz i opłaty
1. Najemca zobowiązuje się płacić Wynajmującemu miesięczny czynsz najmu w wysokości {{czynsz}} z góry do 10. dnia każdego miesiąca.
2. Oprócz czynszu Najemca ponosi koszty: {{oplaty}}.

§ 4. Kaucja
1. W celu zabezpieczenia roszczeń Wynajmującego Najemca wpłaca kaucję w wysokości {{kaucja}}.
2. Kaucja podlega zwrotowi w terminie 30 dni od dnia opróżnienia lokalu i podpisania protokołu odbioru, po potrąceniu ewentualnych należności.

§ 5. Rozwiązanie umowy
1. Każda ze stron może wypowiedzieć umowę z zachowaniem okresu wypowiedzenia wynoszącego {{wypowiedzenie}}.
2. Najemca nie może podnajmować lokalu osobom trzecim bez pisemnej zgody Wynajmującego.

§ 6. Postanowienia końcowe
Wszelkie zmiany umowy wymagają formy pisemnej pod rygorem nieważności. Umowę sporządzono w dwóch jednobrzmiących egzemplarzach.


....................................................          ....................................................
            (Wynajmujący)                                        (Najemca)`,
  },
  {
    slug: 'wypowiedzenie-najmu',
    title: 'Wypowiedzenie umowy najmu mieszkania – wzór',
    shortTitle: 'Wypowiedzenie najmu',
    description:
      'Pismo wypowiadające umowę najmu mieszkania lub pokoju z zachowaniem umownego okresu wypowiedzenia.',
    explanation:
      'Wypowiedzenie umowy najmu należy złożyć na piśmie (osobiście za potwierdzeniem odbioru lub listem poleconym za potwierdzeniem odbioru), zgodnie z terminem wskazanym w umowie najmu.',
    fields: [
      { key: 'miejscowosc', label: 'Miejscowość', defaultValue: 'Wrocław' },
      { key: 'data', label: 'Data pisma', defaultValue: '15.05.2027' },
      { key: 'nadawca', label: 'Imię, nazwisko i adres składającego', defaultValue: 'Karolina Mazur\nul. Św. Marcin 20/12, 61-803 Poznań' },
      { key: 'adresat', label: 'Imię, nazwisko i adres drugiej strony', defaultValue: 'Tomasz Wiśniewski\nul. Lipowa 4, 60-001 Poznań' },
      { key: 'dataUmowy', label: 'Data zawarcia umowy najmu', defaultValue: '01.06.2026' },
      { key: 'adresLokalu', label: 'Adres wynajmowanego lokalu', defaultValue: 'ul. Św. Marcin 20/12, 61-803 Poznań' },
      { key: 'okres', label: 'Okres wypowiedzenia z umowy', defaultValue: '1-miesięcznego' },
      { key: 'dataKonca', label: 'Dzień zakończenia najmu', defaultValue: '30.06.2027' },
    ],
    templateBody: `{{miejscowosc}}, {{data}} r.

{{nadawca}}

Do:
{{adresat}}

WYPOWIEDZENIE UMOWY NAJMU LOKALU MIESZKALNEGO

Niniejszym wypowiadam umowę najmu lokalu mieszkalnego położonego pod adresem: {{adresLokalu}}, zawartą w dniu {{dataUmowy}} r., z zachowaniem {{okres}} okresu wypowiedzenia wynikającego z postanowień umowy.

W związku z powyższym umowa najmu ulegnie rozwiązaniu z dniem {{dataKonca}} r.

Proszę o wyznaczenie dogodnego terminu przekazania lokalu, podpisania protokołu zdawczo-odbiorczego oraz zwrotu wpłaconej kaucji po rozliczeniu ewentualnych opłat licznikowych.


....................................................
(czytelny podpis)`,
  },
  {
    slug: 'reklamacja',
    title: 'Reklamacja towaru (niezgodność z umową) – wzór',
    shortTitle: 'Reklamacja towaru',
    description:
      'Gotowe pismo reklamacyjne do sklepu z tytułu niezgodności towaru z umową (dawniej rękojmia) z żądaniem naprawy, wymiany lub zwrotu pieniędzy.',
    explanation:
      'Od 2023 roku konsumentom przysługują uprawnienia z tytułu niezgodności towaru z umową (przez 2 lata od wydania towaru). W pierwszej kolejności można żądać naprawy lub wymiany, a gdy to niemożliwe lub wada jest istotna — obniżenia ceny bądź odstąpienia od umowy.',
    fields: [
      { key: 'miejscowosc', label: 'Miejscowość', defaultValue: 'Łódź' },
      { key: 'data', label: 'Data zgłoszenia', defaultValue: '18.05.2027' },
      { key: 'klient', label: 'Imię, nazwisko, adres i e-mail/tel.', defaultValue: 'Michał Lewandowski\nul. Piotrkowska 100/5, 90-001 Łódź\ntel. 600 000 000' },
      { key: 'sprzedawca', label: 'Nazwa i adres sprzedawcy', defaultValue: 'Sklep Elektroniczny Sp. z o.o.\nul. Handlowa 10, 00-001 Warszawa' },
      { key: 'produkt', label: 'Nazwa produktu i numer zamówienia/paragonu', defaultValue: 'Ekspres do kawy Model X, paragon nr 4521/2027 z dnia 10.02.2027 r.' },
      { key: 'opisWady', label: 'Opis wady / usterki', defaultValue: 'Urządzenie przestało podgrzewać wodę i wyświetla błąd E04 pomimo odkamieniania zgodnie z instrukcją.', multiline: true },
      { key: 'zadanie', label: 'Żądanie reklamacyjne', defaultValue: 'nieodpłatnej naprawy towaru lub wymiany na nowy egzemplarz wolny od wad' },
    ],
    templateBody: `{{miejscowosc}}, {{data}} r.

{{klient}}

Do:
{{sprzedawca}}

REKLAMACJA TOWARU Z TYTUŁU NIEZGODNOŚCI Z UMOWĄ

Niniejszym zawiadamiam, że zakupiony przeze mnie produkt: {{produkt}}, jest niezgodny z umową.

Opis stwierdzonej niezgodności (wady):
{{opisWady}}

Wada została zauważona w trakcie prawidłowego użytkowania produktu. Na podstawie ustawy o prawach konsumenta żądam {{zadanie}}.

Zgodnie z obowiązującymi przepisami proszę o ustosunkowanie się do niniejszej reklamacji w terminie 14 dni od dnia jej otrzymania.


....................................................
(czytelny podpis konsumenta)`,
  },
  {
    slug: 'rezygnacja-z-umowy',
    title: 'Odstąpienie / rezygnacja z umowy (14 dni) – wzór',
    shortTitle: 'Rezygnacja z umowy',
    description:
      'Wzór oświadczenia o odstąpieniu od umowy zawartej na odległość (zakupy przez internet) lub o rezygnacji z usługi/subskrypcji.',
    explanation:
      'Przy zakupach przez internet lub telefon konsument ma co do zasady 14 dni na odstąpienie od umowy bez podawania przyczyny. Wzór sprawdzi się też przy wypowiedzeniu umowy abonamentowej, siłowni czy kursu.',
    fields: [
      { key: 'miejscowosc', label: 'Miejscowość', defaultValue: 'Katowice' },
      { key: 'data', label: 'Data złożenia oświadczenia', defaultValue: '20.05.2027' },
      { key: 'klient', label: 'Imię, nazwisko i adres konsumenta', defaultValue: 'Ewa Kamińska\nul. Chorzowska 12, 40-001 Katowice' },
      { key: 'firma', label: 'Nazwa i adres przedsiębiorcy', defaultValue: 'Sklep Internetowy Sp. z o.o.\nul. Magazynowa 3, 02-001 Warszawa' },
      { key: 'przedmiot', label: 'Nazwa towaru / usługi / numer umowy', defaultValue: 'Zamówienie nr 12345/2027 (kurtka zimowa)' },
      { key: 'dataZawarcia', label: 'Data zawarcia umowy / odbioru towaru', defaultValue: '12.05.2027' },
      { key: 'konto', label: 'Numer rachunku do zwrotu środków', defaultValue: 'PL 00 1020 0000 0000 0000 0000 0000' },
    ],
    templateBody: `{{miejscowosc}}, {{data}} r.

{{klient}}

Do:
{{firma}}

OŚWIADCZENIE O ODSTĄPIENIU OD UMOWY / REZYGNACJI Z UMOWY

Ja, niżej podpisany/a, niniejszym informuję o moim odstąpieniu od umowy sprzedaży / świadczenia usługi dotyczącej: {{przedmiot}}.

Data zawarcia umowy / odbioru towaru: {{dataZawarcia}} r.

Proszę o zwrot uiszczonych środków w terminie ustawowym na rachunek bankowy numer:
{{konto}}.


....................................................
(czytelny podpis)`,
  },
  {
    slug: 'zgoda-rodzica',
    title: 'Zgoda rodzica na wyjazd lub udział dziecka – wzór',
    shortTitle: 'Zgoda rodzica',
    description:
      'Wzór pisemnej zgody rodzica lub opiekuna prawnego na wyjazd szkolny, kolonie, obóz albo podróż dziecka z inną osobą.',
    explanation:
      'Zgoda rodzica jest wymagana przez szkoły, organizatorów wypoczynku oraz przewoźników (szczególnie przy wyjazdach zagranicznych bez rodziców). Warto podać aktualny numer telefonu kontaktowego na czas wyjazdu.',
    fields: [
      { key: 'miejscowosc', label: 'Miejscowość', defaultValue: 'Lublin' },
      { key: 'data', label: 'Data wystawienia', defaultValue: '22.05.2027' },
      { key: 'rodzic', label: 'Imię i nazwisko rodzica / opiekuna', defaultValue: 'Magdalena Wójcik' },
      { key: 'telefon', label: 'Telefon kontaktowy rodzica', defaultValue: '+48 601 234 567' },
      { key: 'dziecko', label: 'Imię, nazwisko i data ur. / PESEL dziecka', defaultValue: 'Jakub Wójcik, ur. 14.04.2014 r.' },
      { key: 'wydarzenie', label: 'Nazwa wyjazdu / wydarzenia i termin', defaultValue: 'wycieczkę szkolną do Zakopanego w dniach 10–14.06.2027 r.' },
      { key: 'opiekun', label: 'Osoba sprawująca opiekę / organizator', defaultValue: 'Szkoła Podstawowa nr 5 w Lublinie (kierownik wycieczki: Janina Kaczmarek)' },
    ],
    templateBody: `{{miejscowosc}}, {{data}} r.

ZGODA RODZICA / OPIEKUNA PRAWNEGO

Ja, niżej podpisany/a {{rodzic}} (tel. kontaktowy: {{telefon}}), jako rodzic / opiekun prawny małoletniego dziecka: {{dziecko}},

wyrażam zgodę na udział mojego dziecka w: {{wydarzenie}}, pod opieką: {{opiekun}}.

Jednocześnie oświadczam, że stan zdrowia dziecka pozwala na udział w wyjeździe, a w sytuacjach nagłego zagrożenia zdrowia lub życia wyrażam zgodę na podjęcie niezbędnej pomocy medycznej.


....................................................
(czytelny podpis rodzica / opiekuna prawnego)`,
  },
  {
    slug: 'upowaznienie',
    title: 'Upoważnienie do odbioru dokumentów, przesyłki lub dziecka',
    shortTitle: 'Upoważnienie',
    description:
      'Proste upoważnienie do jednorazowego lub stałego odbioru przesyłki, dokumentów z urzędu, wyników badań lub dziecka ze szkoły.',
    explanation:
      'Upoważnienie jest prostszą formą pisemnej dyspozycji do wykonania konkretnej czynności faktycznej (np. odbioru paczki, faktury, świadectwa czy dziecka z placówki). Wskaż numery dokumentów tożsamości obu osób.',
    fields: [
      { key: 'miejscowosc', label: 'Miejscowość', defaultValue: 'Szczecin' },
      { key: 'data', label: 'Data wystawienia', defaultValue: '25.05.2027' },
      { key: 'upowazniajacy', label: 'Imię i nazwisko osoby upoważniającej', defaultValue: 'Krzysztof Dąbrowski' },
      { key: 'upowazniajacyDoc', label: 'Nr dowodu / PESEL upoważniającego', defaultValue: 'ABC 123456' },
      { key: 'upowazniony', label: 'Imię i nazwisko osoby upoważnionej', defaultValue: 'Monika Dąbrowska' },
      { key: 'upowaznionyDoc', label: 'Nr dowodu / PESEL upoważnionego', defaultValue: 'DEF 654321' },
      { key: 'cel', label: 'Przedmiot upoważnienia', defaultValue: 'odbioru dokumentacji oraz korespondencji poleconej w moim imieniu' },
    ],
    templateBody: `{{miejscowosc}}, {{data}} r.

UPOWAŻNIENIE

Ja, niżej podpisany/a {{upowazniajacy}}, legitymujący/a się dokumentem tożsamości / numerem PESEL: {{upowazniajacyDoc}},

niniejszym upoważniam Panią/Pana {{upowazniony}}, legitymującą/ego się dokumentem tożsamości / numerem PESEL: {{upowaznionyDoc}},

do {{cel}}.


....................................................
(czytelny podpis osoby upoważniającej)`,
  },
  {
    slug: 'umowa-kupna-sprzedazy-samochodu',
    title: 'Umowa kupna-sprzedaży samochodu – gotowy wzór PDF',
    shortTitle: 'Umowa sprzedaży auta',
    description:
      'Kompletna umowa kupna-sprzedaży pojazdu z numerem VIN, przebiegiem, ceną, oświadczeniem o stanie technicznym i miejscem na podpisy stron.',
    explanation:
      'Umowa kupna-sprzedaży samochodu jest wymagana do przerejestrowania pojazdu w wydziale komunikacji, zgłoszenia nabycia oraz rozliczenia podatku PCC-3 (2% dla kupującego, jeśli zakup następuje od osoby prywatnej powyżej 1 000 zł).',
    fields: [
      { key: 'miejscowosc', label: 'Miejscowość', defaultValue: 'Poznań' },
      { key: 'data', label: 'Data zawarcia umowy', defaultValue: '15.01.2027' },
      { key: 'sprzedajacy', label: 'Sprzedający (imię, nazwisko, adres, PESEL, dowód)', defaultValue: 'Adam Nowak, ul. Polna 10, 60-001 Poznań, PESEL: 82030400000, dowód: ABC123456' },
      { key: 'kupujacy', label: 'Kupujący (imię, nazwisko, adres, PESEL, dowód)', defaultValue: 'Piotr Kowalczyk, ul. Leśna 4, 60-002 Poznań, PESEL: 91061500000, dowód: DEF654321' },
      { key: 'pojazd', label: 'Marka, model i rok produkcji', defaultValue: 'Toyota Corolla 1.8 Hybrid, rok produkcji 2021' },
      { key: 'nrRej', label: 'Numer rejestracyjny', defaultValue: 'PO 1234A' },
      { key: 'vin', label: 'Numer VIN (nadwozia)', defaultValue: 'NMTBZ3BE00R000000' },
      { key: 'przebieg', label: 'Aktualny przebieg (km)', defaultValue: '78 500 km' },
      { key: 'cena', label: 'Cena sprzedaży (liczbowo i słownie)', defaultValue: '72 000,00 zł (słownie: siedemdziesiąt dwa tysiące złotych 00/100)' },
    ],
    templateBody: `UMOWA KUPNA-SPRZEDAŻY SAMOCHODU

zawarta w dniu {{data}} r. w {{miejscowosc}} pomiędzy:

Sprzedającym: {{sprzedajacy}}
a
Kupującym: {{kupujacy}}.

§ 1. Przedmiot umowy
1. Sprzedający oświadcza, że jest wyłącznym właścicielem pojazdu: {{pojazd}}, numer rejestracyjny: {{nrRej}}, numer nadwozia (VIN): {{vin}}, aktualny przebieg: {{przebieg}}.
2. Sprzedający oświadcza, że pojazd jest wolny od wad prawnych, praw osób trzecich oraz zajęć sądowych i komorniczych.

§ 2. Cena i płatność
1. Strony ustalają wartość przedmiotu umowy na kwotę: {{cena}}.
2. Kupujący zapłacił cenę w całości przy podpisaniu umowy / przelewem na rachunek Sprzedającego*, a Sprzedający potwierdza odbiór zapłaty.

§ 3. Wydanie pojazdu
1. Wydanie pojazdu wraz z kompletem kluczyków, dowodem rejestracyjnym oraz polisą OC następuje w dniu podpisania niniejszej umowy.
2. Kupujący oświadcza, że zapoznał się ze stanem technicznym pojazdu i nie wnosi zastrzeżeń.
3. Koszty podatku od czynności cywilnoprawnych (PCC) ponosi Kupujący.

§ 4. Postanowienia końcowe
Umowę sporządzono w dwóch jednobrzmiących egzemplarzach, po jednym dla każdej ze stron.


....................................................          ....................................................
            (Sprzedający)                                        (Kupujący)`,
  },
  {
    slug: 'list-motywacyjny',
    title: 'List motywacyjny po polsku – gotowy wzór do pracy',
    shortTitle: 'List motywacyjny',
    description:
      'Nowoczesny, zwięzły wzór listu motywacyjnego po polsku z polami do uzupełnienia i pobieraniem PDF. Idealne uzupełnienie CV.',
    explanation:
      'Dobry list motywacyjny powinien mieć maksymalnie jedną stronę A4, nawiązywać bezpośrednio do ogłoszenia o pracę i pokazywać konkretne korzyści dla pracodawcy, zamiast powtarzać punkt po punkcie całe CV.',
    fields: [
      { key: 'miejscowosc', label: 'Miejscowość', defaultValue: 'Warszawa' },
      { key: 'data', label: 'Data', defaultValue: '18.01.2027' },
      { key: 'kandydat', label: 'Imię, nazwisko, e-mail i telefon', defaultValue: 'Anna Nowak\nanna.nowak@example.pl | tel. +48 600 123 456' },
      { key: 'adresat', label: 'Nazwa firmy / Dział rekrutacji', defaultValue: 'Dział Rekrutacji\nFirma XYZ Sp. z o.o.' },
      { key: 'stanowisko', label: 'Stanowisko z ogłoszenia', defaultValue: 'Specjalista ds. Marketingu Cyfrowego' },
      {
        key: 'tresc',
        label: 'Główna treść listu (doświadczenie i motywacja)',
        defaultValue:
          'Od ponad 4 lat zajmuję się prowadzeniem kampanii performance oraz optymalizacją konwersji w e-commerce. W poprzedniej roli odpowiadałam za budżet reklamowy o wartości 80 tys. zł miesięcznie i obniżyłam koszt pozyskania klienta o 22%.\n\nOferta Państwa firmy szczególnie przyciągnęła moją uwagę ze względu na rozwój kanałów własnych oraz międzynarodowe projekty. Chętnie wykorzystam moje doświadczenie w Google Ads, GA4 oraz SEO, aby wspierać dalszy wzrost sprzedaży.',
        multiline: true,
      },
    ],
    templateBody: `{{miejscowosc}}, {{data}} r.

{{kandydat}}

Do:
{{adresat}}

LIST MOTYWACYJNY
Dotyczy: rekrutacji na stanowisko {{stanowisko}}

Szanowni Państwo,

w odpowiedzi na opublikowane ogłoszenie zgłaszam swoją kandydaturę na stanowisko {{stanowisko}}.

{{tresc}}

Będę zaszczycona możliwością omówienia szczegółów mojej aplikacji podczas rozmowy rekrutacyjnej. W załączeniu przesyłam swoje CV.


Z poważaniem,

....................................................
(czytelny podpis)`,
  },
];

export function getTemplateBySlug(slug: string): DocumentTemplate | undefined {
  return DOCUMENT_TEMPLATES.find((t) => t.slug === slug);
}
