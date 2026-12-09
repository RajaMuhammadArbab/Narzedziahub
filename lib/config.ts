/**
 * Centralna konfiguracja serwisu.
 * Zmień poniższe stałe w jednym miejscu przed wdrożeniem produkcyjnym.
 */

export const SITE_NAME = 'Narzedziahub';
export const SITE_DOMAIN = 'narzedziahub.com';
export const SITE_URL = 'https://narzedziahub.com';
export const CONTACT_EMAIL = 'kontakt@narzedziahub.com';

export const SITE_TAGLINE = 'Darmowe narzędzia online, kalkulatory i wzory dokumentów po polsku';
export const SITE_DESCRIPTION =
  'Bezpłatne polskie narzędzia online: generator faktur PDF, kreator CV, kalkulator urlopu i okresu wypowiedzenia, dni robocze, święta 2027, wzory pism oraz poradniki.';

/**
 * Konfiguracja Google AdSense i Google Analytics.
 * Pozostaw puste (''), aby nie ładować zewnętrznych skryptów reklamowych/analitycznych.
 * Skrypty ładują się wyłącznie po uzyskaniu zgody użytkownika w banerze RODO/cookies.
 */
export const ADSENSE_PUBLISHER_ID = ''; // np. 'ca-pub-1234567890123456'
export const ADSENSE_SLOTS = {
  toolTop: '',
  toolBottom: '',
  homeMiddle: '',
  templateBottom: '',
  blogBottom: '',
};

export const GA_MEASUREMENT_ID = ''; // np. 'G-XXXXXXXXXX'
