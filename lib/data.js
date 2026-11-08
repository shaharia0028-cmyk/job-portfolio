export const me = {
  name: "Al Shaharia",
  title: "Junior Full Stack Web Developer",
  email: "shaharia0028@gmail.com",
  phone: "+8801767660028",
  whatsapp: "8801767660028",
  github: "https://github.com/shaharia0028-cmyk",
  linkedin: "https://www.linkedin.com/in/a-s-ovie-b68baa429",
  facebook: "https://www.facebook.com/sshaharia1/",
};

// Level is 1-5 and sets the bar length. Adjust to match how you rate yourself.
export const skills = {
  Frontend: [["HTML", 5], ["CSS", 5], ["JavaScript", 4], ["TypeScript", 3], ["React", 4], ["Next.js", 4], ["Tailwind CSS", 4], ["Bootstrap 5", 4], ["Redux", 3]],
  Backend: [["Node.js", 4], ["Express.js", 4], ["REST APIs", 4], ["BetterAuth and JWT", 3]],
  Database: [["MongoDB", 4], ["Supabase", 3], ["PostgreSQL", 3], ["Redis", 3]],
  "Tools and deployment": [["Git and GitHub", 4], ["Vercel and Netlify", 4], ["Docker", 3], ["VS Code", 5]],
  "Soft skills": [["Teamwork", 4], ["Communication", 4], ["Networking", 4], ["Fast self-learning", 5]],
};

const repo = (name) => `${me.github}/${name}`;

export const projects = [
  {
    slug: "booknook",
    name: "BookNook",
    short: "A community library where readers share, borrow and return books.",
    stack: ["Next.js", "BetterAuth", "Express.js", "MongoDB", "Swiper.js"],
    description: "A library web app where readers add their own books to the shelf and borrow or return them online. Visitors can browse and filter by category, and signed-in members borrow in one click and follow every loan from a personal My Borrows page. Authentication is handled by BetterAuth, and an Express and MongoDB API serves the data.",
    features: [
      "Browse all books and filter by category (Fiction, Science, History, Kids, Others).",
      "Add your own books so other readers can discover and borrow them.",
      "One-click borrowing with a personal My Borrows page.",
      "Secure login with BetterAuth; JWT verified by the Express server through JWKS.",
    ],
    live: "https://booknook-rose.vercel.app",
    repo: repo("Booknook"),
    challenges: [
      "Passing BetterAuth sessions to a separate Express server and verifying the JWT against the JWKS.",
      "Protecting private API routes while keeping public pages fast.",
    ],
    future: ["Due-date reminders.", "Ratings and reviews.", "Admin panel for managing books.", "Advanced search and filters."],
  },
  {
    slug: "bazardor",
    name: "BazarDor",
    short: "A Bangla web app showing the daily prices of everyday essentials at a glance.",
    stack: ["Next.js", "Bangla UI", "Vercel"],
    description: "A Bangla daily market price tracker for everyday essentials such as rice, lentils, oil, vegetables, fish, meat, dairy and spices. Every product shows today's price with an up, down or unchanged indicator, so a shopper can see what moved at a glance.",
    features: [
      "33 products across 8 categories with daily price-change indicators.",
      "Sections for today's biggest price rises and drops.",
      "Individual product pages, plus sign in and sign up.",
      "Fully Bangla interface built for everyday shoppers.",
    ],
    live: "https://bazardor-seven-phi.vercel.app",
    repo: repo("bazardor"),
    challenges: [
      "Showing prices, units and percentage changes clearly in Bangla.",
      "Keeping the home page readable with many products and category shortcuts.",
    ],
    future: ["Price history charts per product.", "Price alerts for favourite items.", "District-wise market prices.", "An admin panel for updating prices."],
  },
  {
    slug: "luxestore",
    name: "LuxeStore",
    short: "E-commerce store with product browsing, cart and order handling.",
    stack: ["Next.js", "Supabase", "Vercel"],
    description: "A full-stack online store for electronics, fashion and home goods, covering product browsing, cart and wishlist, user accounts and order handling, backed by Supabase for data and storage.",
    features: [
      "Shop and category pages with flash-sale and new-arrival sections.",
      "Shopping cart and wishlist.",
      "User authentication and order handling.",
      "Supabase-backed database, deployed on Vercel.",
    ],
    live: "https://luxe-store-58ny.vercel.app/",
    repo: repo("luxe-store"),
    challenges: [
      "Fixing Vercel deployment configuration and environment variables.",
      "Running Supabase migrations cleanly for production.",
      "Solving product image rendering problems.",
    ],
    future: ["Payment gateway integration.", "Admin dashboard and order tracking.", "Product reviews and search filters."],
  },
  {
    slug: "fitlog",
    name: "FitLog",
    short: "A workout library where you pick lifts and build your daily plan.",
    stack: ["Next.js", "Responsive UI", "Vercel"],
    description: "A dark, no-nonsense gym companion. Users browse a library of twelve lifts covering every major muscle group, lock the ones they want into today's plan and save favourites, with live Plan and Saved counters in the navbar.",
    features: [
      "Workout library covering twelve lifts across the major muscle groups.",
      "Add workouts to a personal My Plan page.",
      "Save favourite workouts with live Plan and Saved counters.",
      "Responsive layout for mobile and desktop.",
    ],
    live: "https://b14-a06-next.vercel.app",
    repo: repo("fitlog"),
    challenges: [
      "Keeping the plan and saved lists in sync with the navbar counters across pages.",
      "Designing a dark theme that stays readable on small screens.",
    ],
    future: ["Set, rep and weight logging.", "Weekly progress summaries.", "More exercises and filters by muscle group.", "User accounts to sync plans across devices."],
  },
];
