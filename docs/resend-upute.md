# Resend — upute za kontakt formu (Luxbit)

Kontakt forma šalje poruke preko [Resend](https://resend.com). Bez API ključa slanje neće raditi.

## 1. Račun i API ključ

1. Otvori [resend.com](https://resend.com) i registriraj se (preporuka: isti e-mail kao **primatelj** poruka, npr. `luxbitdev@gmail.com`, jer test adresa `onboarding@resend.dev` često šalje samo na adresu s kojom si registriran).
2. U dashboardu idi na **API Keys** i kreiraj novi ključ (npr. “Luxbit web”).
3. Kopiraj ključ koji počinje s `re_`.

## 2. Lokalni razvoj (`.env.local`)

U korijenu projekta (`moj-portfolio`) kreiraj datoteku **`.env.local`** (ne commitaj je — već je u `.gitignore`):

```env
RESEND_API_KEY=re_tvoj_stvarni_kljuc
```

Opcionalno:

```env
CONTACT_TO_EMAIL=luxbitdev@gmail.com
RESEND_FROM=Luxbit <onboarding@resend.dev>
```

- **`CONTACT_TO_EMAIL`** — tko prima upite (zadano u kodu je već `luxbitdev@gmail.com` ako ovo izostaviš).
- **`RESEND_FROM`** — pošiljatelj u inboxu. Dok nemaš verificiranu domenu, koristi `Luxbit <onboarding@resend.dev>`.

Pokreni `npm run dev` i probaj formu.

## 3. Produkcija (npr. Vercel)

1. U postavkama projekta otvori **Environment Variables**.
2. Dodaj `RESEND_API_KEY` (i po želji `CONTACT_TO_EMAIL`, `RESEND_FROM`).
3. Spremi i napravi **novi deploy** da se varijable učitaju.

## 4. Vlastita domena (kasnije)

1. U Resendu dodaj domenu i postavi DNS zapise koje traže.
2. Kad je domena verificirana, postavi npr.:

```env
RESEND_FROM=Luxbit <hello@tvoja-domena.com>
```

## 5. Više informacija

- Primjer varijabli: `.env.example` u korijenu projekta.
- Logika slanja: `lib/contact-email.ts`, server akcija: `app/actions/contact.ts`.
