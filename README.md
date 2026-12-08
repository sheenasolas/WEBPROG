# Internet Archive USERDES — React migration

Run `npm install`, then `npm run dev`. Run `npm run build` before submission. This is a Vite project with Tailwind v4 and the original custom CSS; Bootstrap Icons are retained, not Bootstrap CSS or JS. Hash routes work under repository subpaths.

All 14 original pages are in src/pages. Shared.jsx contains reusable Navbar, TopBar, ItemCard, CollectionGrid, TileGrid, FAQ, AuthForm and DonationForm components. Collection pages lift query and sort state into their page component and pass props to children. Original repeated sample records are preserved, including duplicate titles. Home tiles and collection cards use arrays and map with unique IDs.

Try mobile menu, collection live search and sorting, FAQ expansion, login/signup validation, and donation amount/frequency. Authentication, donations and uploads are front-end demos only. Header search opens archive.org. Some original placeholder links (including Forum) have no supplied destination. External images need internet. The missing local login background was replaced with the original home background URL; upload icon was recreated. No browser/build test was possible because npm dependencies were not cached. JSX syntax was checked using TypeScript's parser.

If integrating into an existing Vite project, back up your files and merge src/pages, src/components, styles.css and App.jsx rather than overwriting your own work blindly.

For a new project, the equivalent setup command is `npm create vite@latest archive-react -- --template react`, then `npm install tailwindcss @tailwindcss/vite`. The supplied folder already contains the equivalent configuration.

Git: make meaningful commits as you review and integrate the project. Create a public repository on GitHub, add its remote, and push your branch. No GitHub repository was created or pushed here.
