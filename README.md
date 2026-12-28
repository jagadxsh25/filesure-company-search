# FileSure Company Search

A responsive static website for searching the 600 company records included in `data/companies.json`.

**Live website:** https://jagadxsh25.github.io/filesure-company-search/

**GitHub repository:** https://github.com/jagadxsh25/filesure-company-search

## Features
- Search current company name, previous company names, and CIN.
- Approximate matching to help with common spelling mistakes.
- Filter by state and company status.
- Paginated results (10 per page).
- Export the current filtered/search results to CSV.
- Responsive layout for desktop and mobile.

## Data note
The project package contains 600 records. The site displays the supplied dataset fields and does not independently verify company information against the Ministry of Corporate Affairs (MCA). Do not describe the records as verified official records unless you have independently confirmed that.

## Run locally
1. Open this folder in VS Code.
2. Install the **Live Server** extension if needed.
3. Right-click `index.html` and choose **Open with Live Server**.
4. The site opens in your browser.

Alternatively, open a terminal in this folder and run `npx --yes http-server .`, then visit the local address shown in the terminal.

## Test before submission
Try:
- A full current company name.
- A previous company name (if one is present in the data).
- A CIN.
- A deliberately misspelled company name.
- A state and status filter together.
- A query that should return no results.
- The CSV download.
- The site on a narrow/mobile screen.

Check the results against the original dataset. Fuzzy matching is a convenience, so review its matches and thresholds before submission.

## Publish with GitHub Pages
1. Create a **public** repository on GitHub.
2. Upload the contents of this folder (not the ZIP file).
3. Open repository **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. Wait for GitHub Pages to publish and test the public URL in a private/incognito browser.

## Project structure
```text
filesure-company-search/
├── index.html
├── styles.css
├── app.js
└── data/
    └── companies.json
```

## Before submitting
- Confirm all 600 records match the dataset FileSure supplied.
- Test search, filters, empty results, pagination, and CSV export.
- Add your actual, unedited AI chat exports to an `ai-chats/` folder.
- Record your own 5–10 minute walkthrough and explain the decisions and checks you genuinely made.
- Keep a note of any bugs you found and how you corrected them.

## Architecture
This is a static front-end application. The browser loads the JSON file and performs searching and filtering locally. For a 600-record assignment dataset, this avoids the extra setup of a server or database. A larger production system may need server-side search, access controls, and a verified data source.
