# Patungin

Split-bill app for student groups. Event and expense data is stored in the current browser only.

## Features

- Create events with 2–20 uniquely named members
- Add rupiah expenses with an equal split across selected members
- View event expenses, members, net balances, and suggested transfers
- Copy an Indonesian summary to the clipboard
- Delete events and expenses with an in-page confirmation
- Prevent removing members already used in expenses
- Persist data in localStorage and explain storage errors inline

## Tech stack

React, Vite, React Router, plain CSS, localStorage, and Vitest.

## Install and run

```sh
npm install
npm run dev
```

## Run tests and build

```sh
npm test
npm run build
```

## Folder structure

```text
src/
  components/  Reusable UI patterns
  lib/         Rupiah, settlement, and storage helpers
  pages/       (Route views are currently composed in App.jsx)
  styles/      Design tokens and global styles
  App.jsx      Routes and screens
  main.jsx     React entry point
```

## Credits

- React, Vite, React Router, Vitest
- Google Fonts: Fredoka and Nunito
- No external illustration assets; mascot/avatar artwork is rendered as inline text/CSS UI.
