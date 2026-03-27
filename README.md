# Client_Project_Starter_Code
Starter code for the Fall 2025 & Winter 2026 Client Project

:root{
  --text: #111;
  --muted: #555;
  --bg: #fff;
  --surface: #f4f6f8;
  --um-blue: #00274C;
  --border: #d6d6d6;
  --radius: 12px;
}

body{
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  color: var(--text);
  background: var(--bg);
  line-height: 1.6;
  padding: 1rem;
}

/* Keep content readable on large screens WITHOUT breakpoints */
.wrapper{
  max-width: 70rem;
  margin: 0 auto;
}

/* Skip link  */
.skip-link{
  position: absolute;
  left: -999px;
  top: 0;
}

.skip-link:focus{
  left: 1rem;
  top: 1rem;
  background: #000;
  color: #fff;
  padding: 0.6rem 0.8rem;
  border-radius: 0.5rem;
  z-index: 999;
}

/* Logo */
.logo{
  display: flex;
  justify-content: center;
  margin-bottom: 0.5rem;
}

.logo img{
  width: clamp(120px, 28vw, 220px);
  height: auto;
  border-radius: 0;
  display: block;
}

/* Typography */

h1{
  font-size: clamp(1.6rem, 4vw, 2.2rem);
  line-height: 1.2;
  margin: 0.25rem 0 1rem;
}

h2{
  font-size: clamp(1.2rem, 3vw, 1.5rem);
  line-height: 1.25;
  margin: 0 0 0.5rem;
}

p{ margin: 0 0 1rem; }

a{
  color: var(--um-blue);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

a:focus{
  outline: 3px solid var(--um-blue);
  outline-offset: 3px;
}

/* Header / Nav */
header{
  margin-bottom: 1rem;
}

nav ul{
  display: flex;
  flex-wrap: wrap;              /* makes it adapt to screen size */
  gap: 0.5rem;
  margin: 0.75rem 0 1.25rem;
}

nav a{
  display: block;
  padding: 0.75rem 0.9rem;      /* tap target size */
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 999px;
  text-decoration: none;
  font-weight: 600;
  color: var(--text);
}

nav a:hover{
  background: #e9edf2;
}

/* Active page indicator (accessible: not just color) */
nav a[aria-current="page"]{
  border: 2px solid var(--um-blue);
  background: #e8eef8;
  box-shadow: 0 0 0 2px rgba(0,39,76,0.15);
}

/* Main layout using GRID */
main{
  display: grid;
  gap: 1rem;
}

/* Make sections into “cards” */
main > section{
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1rem;
}

/* Turn sections into a responsive grid */
main{
  grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
}

/* first section — make it full-width */
main > section:first-of-type{
  grid-column: 1 / -1;
}

/* Lists inside sections (if use ul/li) */
main ul{
  list-style: disc;
  padding-left: 1.2rem;
}

main li{
  margin: 0.35rem 0;
}

main img{
  width: 100%;
  height: auto;
  display: block;
}

/* Footer */
footer{
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.95rem;
  text-align: center;
}


