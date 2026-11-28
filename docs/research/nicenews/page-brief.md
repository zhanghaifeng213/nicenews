# nicenews.com signup

Source: https://nicenews.com/ (WordPress page id 56860). The news index is https://nicenews.com/home and is out of scope.

## Route map

| Source | Local | Files |
| --- | --- | --- |
| https://nicenews.com/ | `/` | `src/app/page.tsx`, `src/components/sites/nicenews/sign-up-page.tsx`, `subscribe-form.tsx`, `signup.css` |

Out-of-scope links stay on nicenews.com: `/home`, `/privacy-policy/`, `/terms/`.

## Sections

1. 3px `#ffb600` bar (header border-top).
2. White header, 71px, 1px `#9d9d9d` bottom rule, centered wordmark 140px wide.
3. 33px gap, then a cream `#f5f4f1` row. Content width 825px, column gap 100px, copy vertically centered against the phone. Below 1025px the row is full width with 20px side padding and the N is hidden. Below 768px the phone is hidden.

## Type

Root font size follows Astra: 125%, 114% under 922px, 125% again under 545px.

- H1: Newsreader 600, 52px / 120%, `#1e293b`. 38px under 768px.
- Lede: Inter 400, 1rem / 30px. 18px under 768px.
- Continue: Inter 500, 0.8rem / 19.2px.
- Form: Inter 600, 12px. Input `#f9fafb` / border `#232323` / text `#666`. Button `#232323` / `#ffb600`, hover swaps those colors.
- Legal line: Inter 10px / 12px, `#1e293b`, top rule `#9d9d9d`.

## Assets

- `public/sites/nicenews/logo.svg`
- `public/sites/nicenews/mark.svg`
- `public/sites/nicenews/arrow.png`
- `public/sites/nicenews/phone.png`

## Interactions

Invalid email shows “Sorry, your email address is not valid. Please try again.” and a red border. A valid address shows the thank-you line locally and does not post to Nice News.

Search, the subscribe modal, and the paywall dialog exist in the source DOM but are closed on this page. The rotating ad is not part of the signup layout.
