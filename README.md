# Kamal Book Shop — Static Catalogue

This repository contains a mobile-first static catalogue for a family-owned bookstore in Mumbai. It is built with HTML, CSS, and JavaScript and requires no backend — ready for GitHub Pages.

Structure
- index.html
- css/style.css
- js/app.js
- data/books.json  (inventory file)
- images/          (place your book photos here)

Quickstart
1. Place your book photos into the `images/` folder. Filenames must match the `image` field in `data/books.json`.
2. Edit `data/books.json` to add or update book entries (see format below).
3. Open `index.html` in a browser or push to GitHub and enable Pages (branch: main) to publish.

WhatsApp number
- Open `js/app.js` and change the `CONFIG.whatsappNumber` value at the top. Use the international format (example: +919876543210).

Adding books
1. Add the book photo to `images/` (e.g. mybook.jpg).
2. Add a JSON object to `data/books.json` with the required fields:

  {
    "id":"6",
    "title":"Title",
    "author":"Author",
    "category":"Fiction",
    "description":"Short description...",
    "condition_rating":4,
    "condition_text":"Excellent",
    "availability":"In Stock",
    "image":"mybook.jpg",
    "featured": false
  }

No HTML changes are required to add new books.

Scaling to thousands of books
- For small to medium inventories, serving static JSON is fine. For thousands of books, we recommend:
  - Paginate on the client and fetch in pages (or use server-side endpoints)
  - Use a lightweight search index (Lunr.js / Fuse.js) for faster client search
  - Store metadata in a CDN or object storage and serve images via optimized CDN for performance

Deployment (GitHub Pages)
1. Create a new GitHub repository and push this folder.
2. In the repository settings -> Pages, choose the `main` branch and `/ (root)`.
3. The site will be served at `https://<username>.github.io/<repo>/`.

Where to put book photos
- Place them in the `images/` folder. Filenames must match the `image` field in `data/books.json`.

How to update inventory data
- Edit `data/books.json` and follow the schema above.

Support
If you want, I can add Fuse.js search, pagination, or a small script to generate thumbnails for faster loading.
