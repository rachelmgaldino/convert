# Convert — Currency Converter (USD/EUR/GBP → BRL)

Simple currency converter that takes an amount in a selected foreign currency (USD, EUR, GBP) and converts it to Brazilian Real (BRL) using fixed exchange rates.

**Note on authorship:** this project is from my Rocketseat course. The base HTML/CSS layout was provided by the course/template, and my contribution here is the JavaScript logic (form handling, input sanitization, conversion, and formatting).

## Overview

This project focuses on DOM manipulation and form events with vanilla JavaScript. The user enters an amount, selects a currency, and instantly gets a formatted BRL conversion along with a short “rate description” line.

**Demo:**

![Project screenshot](./img/project-gif.gif)

## Features

- ✅ Converts USD/EUR/GBP to BRL using predefined daily rates
- ✅ Input sanitization (accepts digits only)
- ✅ BRL formatting via `toLocaleString('pt-BR', { style: 'currency' })`
- ✅ Result panel that appears only after conversion

## Tech Stack

- HTML
- CSS
- JavaScript (vanilla)

## Getting Started

### Run locally

1. Clone the repository:

```bash
git clone https://github.com/rachelmgaldino/convert-template.git
cd convert-template
```

2. Open `index.html` in your browser.

## Project Structure

```
convert-template/
├── index.html
├── styles.css
├── scripts.js
└── img/
	├── bg.png
	├── check.svg
	├── chevron-down.svg
	└── logo.svg
```

## Key Features

### Currency conversion + formatted output

The conversion is calculated from a fixed exchange-rate table in `scripts.js`, then rendered into the footer with BRL formatting for readability.

**Technical approach:** form submit handler + DOM updates + `Intl.NumberFormat` via `toLocaleString`.

## What I Learned

- Handling form submission and preventing default navigation
- Sanitizing input with regex
- Updating UI state with classes (show/hide result)
- Formatting currency for `pt-BR` locales

## What I’d Improve

- [ ] Support decimals/cents in the input (current version keeps digits only)
- [ ] Fetch live exchange rates from an API instead of fixed constants
- [ ] Add automated tests for formatting/conversion utilities

## Credits

- UI (HTML/CSS) template provided by Rocketseat (course material)
- JavaScript implementation by Rachel Galdino

## Contact

**Rachel Galdino**

- Email: [rachel.galdino@proton.me](mailto:rachel.galdino@proton.me)
- LinkedIn: https://www.linkedin.com/in/rachel-galdino/
- GitHub: https://github.com/rachelmgaldino
