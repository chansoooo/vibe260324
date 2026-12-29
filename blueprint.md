# Lotto Number Generator

## Overview

This is a simple web application that generates lottery numbers.

## Features

*   Generate 6 unique random numbers between 1 and 45.
*   Display the generated numbers.
*   Display a history of the last 5 generated number sets.
*   **Dark/Light Mode Toggle:** Switch between dark and light themes with persistence using `localStorage`.
*   **Real-time Market Data:** WTI Oil, Silver, AMD, Tesla and SpaceX (SPCX) mini charts at the top of the site, integrated with theme switching. Samsung Electronics, SK hynix and Samsung SDS are link cards to Naver Finance, because TradingView blocks KRX symbols in embedded widgets. The list is `MARKET_ITEMS` in `main.js`.
*   **Partnership Inquiry Form:** A simple contact form for partnerships, powered by Formspree.
*   **쌍등기 (Ssangdeunggi) game:** A self-contained 3D action RPG prototype served at `/ssangdeung/` (`ssangdeung/index.html`, loads three.js from jsDelivr). The lotto page links to it from the top controls ("쌍등기 게임 하기").
*   **일테동 테니스 동호회:** Saturday sign-up, game score log and yearly ranking page at `/tennis/`, with JSON backup/restore and Excel export. Shared data lives in Firebase Firestore (`tennis/firebase-config.js`, `tennis/store.js`, rules in `tennis/firestore.rules`). The lotto page links to it from the top controls ("테니스 동호회").

## Design

*   **Layout:** A single-column layout with a market data section at the top, followed by the lottery generator and a partnership inquiry section.
*   **Colors:** A modern color palette with dark (default) and light modes.
*   **Typography:** Clear and readable fonts.
*   **Components:**
    *   Market cards, 4 columns on desktop and 2 on phones (TradingView charts and Naver Finance links).
    *   A theme toggle button.
    *   A "Generate" button for lottery numbers.
    *   A display area for current and historical numbers.
    *   A partnership inquiry form with Name, Email, and Message fields.


## Plan

1.  **HTML (`index.html`):**
    *   Set up the basic HTML structure with a title, a main container, a button, and containers for the numbers.
    *   Add a theme toggle button.
    *   Add a partnership inquiry section with a Formspree action.
2.  **CSS (`style.css`):**
    *   Style the body, container, buttons, and number display areas.
    *   Use CSS variables for colors.
    *   Define a `.light-mode` class for the light theme.
    *   Add transitions for smooth theme switching.
    *   Style the partnership inquiry form for consistency across themes.
3.  **JavaScript (`main.js`):**
    *   Create a custom element `lotto-numbers` to display a set of 6 numbers.
    *   Implement the logic to generate 6 unique random numbers.
    *   Add an event listener to the "Generate" button.
    *   Implement theme toggle logic with `localStorage` persistence.
4.  **Game page (`ssangdeung/index.html`):**
    *   Single HTML file (v1.7) copied from the 쌍등기 prototype; no build step.
    *   Add a "쌍등기 게임 하기" link next to the theme toggle on the lotto page.


