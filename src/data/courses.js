// Course catalogue.
//
// `learn` is the short list shown on the course card.
// Everything else feeds the course detail page at /courses/:slug.
//
// levelRank: 1 = beginner, 2 = intermediate, 3 = advanced. Used by the
// level meter on cards, so it carries real information rather than decoration.

export const courses = [
  // ---- New for 2026: AI, automation and freelancing ----------------------
  // `isNew: true` shows a "New" badge on the card and puts the course under
  // the "New: AI & freelancing" filter. Remove it once a course is no longer new.
  {
    slug: 'ai-powered-web-development',
    isNew: true,
    title: 'AI-Powered Web Development',
    level: 'Beginner to Intermediate',
    levelRank: 2,
    duration: '10 weeks',
    format: 'Online, live classes + recordings',
    description:
      'Build and ship real websites faster by working with AI coding assistants, without losing the skill to fix what they write.',
    intro:
      'Clients and agencies now expect developers to use AI tools every day. This course teaches you to plan, prompt, review and debug AI-written code, so you deliver in days what used to take weeks, and you still understand every line you hand over.',
    learn: [
      'Prompting AI to write HTML, CSS and React',
      'Reviewing and fixing AI-written code',
      'Building full pages from a design or screenshot',
      'Shipping client sites in days, not weeks',
    ],
    modules: [
      {
        title: 'How AI coding tools work',
        topics: ['What AI assistants are good and bad at', 'Setting up an AI-ready editor', 'Writing a clear brief for the AI', 'Keeping your code and keys safe'],
      },
      {
        title: 'Pages from a brief',
        topics: ['Turning a client brief into a page plan', 'Generating sections and components', 'Making it work on small phones', 'Checking the output in DevTools'],
      },
      {
        title: 'Reading code you did not write',
        topics: ['Spotting broken or risky code', 'Asking the AI to explain itself', 'Refactoring into clean components', 'When to throw it away and start again'],
      },
      {
        title: 'React apps with AI',
        topics: ['Scaffolding a Vite + React project', 'Forms, routing and API data', 'Debugging with error messages and AI', 'Performance and accessibility checks'],
      },
      {
        title: 'Adding AI features to websites',
        topics: ['Chat and FAQ assistants', 'Calling an AI API safely from a server', 'Costs, limits and fallbacks', 'Urdu and Roman Urdu replies'],
      },
      {
        title: 'Delivering to a client',
        topics: ['Deploying on Vercel', 'Connecting a domain', 'Writing a handover note', 'Pricing AI-assisted work fairly'],
      },
    ],
    outcomes: [
      'Build a complete, responsive website in a few days with AI help',
      'Catch and fix the mistakes AI tools make before a client sees them',
      'Add a working AI chat assistant to a business website',
      'Show a portfolio of shipped projects, not just practice files',
    ],
    projects: ['A restaurant site built from a screenshot', 'A React dashboard with live data', 'A business website with an AI FAQ assistant'],
    tools: ['VS Code', 'AI coding assistants', 'React', 'Vercel'],
    requirements: ['Basic HTML & CSS, or the HTML & CSS course', 'A laptop or computer'],
    nextUp: ['react', 'full-stack-web-development'],
  },
  {
    slug: 'ai-automation-for-business',
    isNew: true,
    title: 'AI Automation for Business',
    level: 'Beginner',
    levelRank: 1,
    duration: '6 weeks',
    format: 'Online, live classes + recordings',
    description:
      'Automate WhatsApp replies, orders, leads and reports for real businesses, then sell it as a service.',
    intro:
      'Every shop, clinic and online brand in Pakistan is answering the same WhatsApp questions by hand. This course teaches you to build automations and AI assistants that do that work, and how to set them up for paying clients.',
    learn: [
      'No-code automation workflows',
      'WhatsApp and Instagram auto-replies',
      'AI assistants trained on business data',
      'Selling automation as a monthly service',
    ],
    modules: [
      {
        title: 'Thinking in workflows',
        topics: ['Triggers, steps and outputs', 'Finding the repetitive work in a business', 'Mapping a process on paper', 'Choosing the right tool'],
      },
      {
        title: 'Your first automations',
        topics: ['Forms to Google Sheets', 'Email and message alerts', 'Scheduled reports', 'Testing and fixing a broken flow'],
      },
      {
        title: 'AI inside the workflow',
        topics: ['Summarising and sorting messages', 'Writing replies in Urdu and English', 'Extracting order details from text', 'Keeping a human in the loop'],
      },
      {
        title: 'WhatsApp for business',
        topics: ['WhatsApp Business and catalogues', 'Auto-replies and quick replies', 'Order and booking bots', 'Rules to avoid getting blocked'],
      },
      {
        title: 'A business assistant',
        topics: ['Feeding it prices, FAQs and policies', 'Handing over to a real person', 'Measuring what it saves', 'Privacy and customer data'],
      },
      {
        title: 'Selling it',
        topics: ['Packaging an automation offer', 'Demos that close clients', 'Monthly retainers', 'Support and maintenance'],
      },
    ],
    outcomes: [
      'Build automations that save a business hours every week',
      'Set up a WhatsApp assistant that answers customers in Urdu or English',
      'Connect forms, sheets, email and messaging without writing code',
      'Offer automation to local businesses as a paid service',
    ],
    projects: ['A lead-capture flow into Google Sheets', 'A WhatsApp order bot for a clothing brand', 'An AI FAQ assistant for a clinic'],
    tools: ['n8n or Make', 'Google Sheets', 'WhatsApp Business', 'AI APIs'],
    requirements: ['Comfortable using a computer and smartphone', 'No coding experience needed'],
    nextUp: ['freelancing-with-ai', 'ai-powered-web-development'],
  },
  {
    slug: 'freelancing-with-ai',
    isNew: true,
    title: 'Freelancing with AI: Upwork & Fiverr',
    level: 'Beginner',
    levelRank: 1,
    duration: '4 weeks',
    format: 'Online, live classes + recordings',
    description:
      'Turn a skill you already have into your first paid clients on Upwork, Fiverr and LinkedIn.',
    intro:
      'Knowing a skill is not the same as getting paid for it. This course walks you through building a profile, writing proposals, pricing your work and delivering to international clients, using AI to work faster without sounding like everyone else.',
    learn: [
      'Profiles that win clients',
      'Proposals that get replies',
      'Pricing and payments from Pakistan',
      'Using AI to deliver faster',
    ],
    modules: [
      {
        title: 'Choosing what to sell',
        topics: ['Picking a niche that pays', 'Researching demand on Upwork and Fiverr', 'Packaging a skill as a service', 'Setting realistic first goals'],
      },
      {
        title: 'Profile and portfolio',
        topics: ['A profile title and overview that converts', 'Portfolio pieces from practice projects', 'Fiverr gigs that rank', 'LinkedIn for inbound work'],
      },
      {
        title: 'Proposals and outreach',
        topics: ['Reading a job post properly', 'Writing short, specific proposals', 'Using AI without sounding generic', 'Following up without being annoying'],
      },
      {
        title: 'Working with clients',
        topics: ['Calls and written communication', 'Scope, milestones and revisions', 'Handling difficult clients', 'Getting 5-star reviews'],
      },
      {
        title: 'Money and growth',
        topics: ['Pricing and raising rates', 'Receiving payments in Pakistan', 'Repeat clients and retainers', 'Building a small team later'],
      },
    ],
    outcomes: [
      'Publish a complete Upwork or Fiverr profile with portfolio pieces',
      'Write proposals that get replies from real clients',
      'Price your work with confidence',
      'Receive international payments in Pakistan',
    ],
    projects: ['Your live freelance profile', 'Three portfolio case studies', 'A proposal template library'],
    tools: ['Upwork', 'Fiverr', 'LinkedIn', 'AI writing assistants'],
    requirements: ['One skill you can offer (design, coding, writing, marketing or similar)', 'A laptop and internet connection'],
    nextUp: ['ai-automation-for-business', 'ai-powered-web-development'],
  },
  {
    slug: 'shopify-ecommerce',
    isNew: true,
    title: 'Shopify & E-commerce',
    level: 'Beginner',
    levelRank: 1,
    duration: '6 weeks',
    format: 'Online, live classes + recordings',
    description:
      'Build, launch and run an online store, taught by a team that builds Shopify stores for Pakistani brands.',
    intro:
      'Online selling keeps growing in Pakistan, and every new brand needs a store that works on cheap phones and handles cash on delivery. Learn to build stores for your own products or for clients, the same way we build them for ours.',
    learn: [
      'Shopify store setup from scratch',
      'Themes, products and collections',
      'Cash on delivery, payments and shipping',
      'Selling through Instagram and TikTok',
    ],
    modules: [
      {
        title: 'Store foundations',
        topics: ['Choosing a plan and domain', 'Store settings for Pakistan', 'Navigation and pages', 'Policies customers trust'],
      },
      {
        title: 'Products that sell',
        topics: ['Product photos and descriptions', 'Variants, sizes and stock', 'Collections and filters', 'Writing descriptions with AI'],
      },
      {
        title: 'Design and speed',
        topics: ['Customising a theme', 'Mobile-first layout', 'Speed on slow connections', 'Apps worth installing'],
      },
      {
        title: 'Orders and delivery',
        topics: ['Cash on delivery setup', 'Courier integrations', 'Shipping rates by city', 'Order confirmation on WhatsApp'],
      },
      {
        title: 'Getting sales',
        topics: ['Instagram and TikTok shops', 'Discount codes and sales events', 'Abandoned cart messages', 'Reading your analytics'],
      },
      {
        title: 'Stores for clients',
        topics: ['Taking a store brief', 'Handover and training videos', 'Pricing store builds', 'Monthly store support'],
      },
    ],
    outcomes: [
      'Launch a complete Shopify store that takes real orders',
      'Set up cash on delivery, couriers and shipping for Pakistan',
      'Drive first sales from social media',
      'Build stores for clients as a paid service',
    ],
    projects: ['A clothing store with COD and courier setup', 'A one-product landing store', 'A store handover pack for a client'],
    tools: ['Shopify', 'Canva', 'AI writing assistants', 'Meta & TikTok shops'],
    requirements: ['No coding experience needed', 'A laptop and internet connection'],
    nextUp: ['freelancing-with-ai', 'html-css'],
  },
  // ---- Core coding courses ------------------------------------------------
  {
    slug: 'html-css',
    title: 'HTML & CSS',
    level: 'Beginner',
    levelRank: 1,
    duration: '6 weeks',
    format: 'Online, live classes + recordings',
    description:
      'Build the structure and look of a real web page, from semantic markup to modern layout.',
    intro:
      'Every website you have ever used is HTML and CSS underneath. This is the first course to take if you have never written code before — by the end of it you will have a personal portfolio page live on the internet.',
    learn: [
      'Semantic HTML5 structure',
      'Flexbox and CSS Grid',
      'Responsive layouts for phones',
      'Reusable styling patterns',
    ],
    modules: [
      {
        title: 'How the web works',
        topics: ['Browsers, servers and URLs', 'Setting up VS Code', 'Your first HTML page', 'How to read documentation'],
      },
      {
        title: 'Structure with HTML',
        topics: ['Headings, lists and links', 'Images and media', 'Forms and inputs', 'Semantic tags and accessibility basics'],
      },
      {
        title: 'Styling with CSS',
        topics: ['Selectors and specificity', 'The box model', 'Colour, spacing and typography', 'Custom properties (CSS variables)'],
      },
      {
        title: 'Modern layout',
        topics: ['Flexbox for rows and columns', 'CSS Grid for page layouts', 'Positioning and stacking', 'When to use which'],
      },
      {
        title: 'Responsive design',
        topics: ['Mobile-first thinking', 'Media queries and breakpoints', 'Fluid type and spacing', 'Testing on real phones'],
      },
      {
        title: 'Polish and publish',
        topics: ['Transitions and hover states', 'Organising your CSS files', 'Deploying free with Netlify', 'Handing a page to a client'],
      },
    ],
    outcomes: [
      'Write clean, semantic HTML that search engines and screen readers understand',
      'Lay out any page design using Flexbox and Grid without guesswork',
      'Make a site work properly on a small Android phone, not just a laptop',
      'Publish a live site with your own URL',
    ],
    projects: ['A personal portfolio page', 'A local business landing page', 'A pricing page rebuilt from a screenshot'],
    tools: ['VS Code', 'Chrome DevTools', 'Netlify'],
    requirements: ['A computer with a browser', 'No coding experience needed'],
    nextUp: ['javascript', 'frontend-web-development'],
  },
  {
    slug: 'javascript',
    title: 'JavaScript',
    level: 'Beginner',
    levelRank: 1,
    duration: '8 weeks',
    format: 'Online, live classes + recordings',
    description:
      'Learn the language that makes pages do things — from core syntax to working with live data.',
    intro:
      'JavaScript is where a page stops being a document and starts being an application. This course takes you from your first variable to fetching real data from an API and rendering it on screen.',
    learn: [
      'Variables, functions and logic',
      'DOM manipulation',
      'Modern ES6+ syntax',
      'Working with APIs and JSON',
    ],
    modules: [
      {
        title: 'Language foundations',
        topics: ['Variables, types and operators', 'Conditionals and loops', 'Functions and scope', 'Reading error messages'],
      },
      {
        title: 'Arrays and objects',
        topics: ['Array methods: map, filter, reduce', 'Objects and destructuring', 'Spread and rest', 'Modelling real data'],
      },
      {
        title: 'The DOM',
        topics: ['Selecting and changing elements', 'Events and event delegation', 'Building UI from data', 'Forms and validation'],
      },
      {
        title: 'Asynchronous JavaScript',
        topics: ['Callbacks, promises, async/await', 'fetch() and HTTP basics', 'Working with JSON', 'Loading and error states'],
      },
      {
        title: 'Browser APIs',
        topics: ['localStorage', 'Dates and formatting', 'Intersection and resize observers', 'Debugging in DevTools'],
      },
      {
        title: 'Code others can read',
        topics: ['Splitting code into modules', 'Naming and small functions', 'Common bugs and how to avoid them', 'A short intro to testing'],
      },
    ],
    outcomes: [
      'Read and write modern JavaScript confidently',
      'Build interactive features without copying from Stack Overflow',
      'Pull live data from a public API and display it',
      'Debug your own code instead of getting stuck',
    ],
    projects: ['A weather app using a live API', 'A to-do list that survives a refresh', 'A product filter and search UI'],
    tools: ['VS Code', 'Chrome DevTools', 'Postman'],
    requirements: ['HTML & CSS, or the HTML & CSS course'],
    nextUp: ['react', 'frontend-web-development'],
  },
  {
    slug: 'react',
    title: 'React.js',
    level: 'Intermediate',
    levelRank: 2,
    duration: '8 weeks',
    format: 'Online, live classes + recordings',
    description:
      'Build fast, component-based interfaces with the library most agencies now hire for.',
    intro:
      'React is the most requested frontend skill in job listings and on freelance platforms. This course focuses on building real screens — lists, forms, routing and API data — rather than toy examples.',
    learn: [
      'Components and props',
      'State and hooks',
      'Routing with React Router',
      'Connecting to APIs',
    ],
    modules: [
      {
        title: 'Thinking in components',
        topics: ['JSX and rendering', 'Props and composition', 'Lists and keys', 'Conditional rendering'],
      },
      {
        title: 'State and hooks',
        topics: ['useState and useEffect', 'Lifting state up', 'useRef and useMemo', 'Writing a custom hook'],
      },
      {
        title: 'Forms and user input',
        topics: ['Controlled inputs', 'Validation and error messages', 'Multi-step forms', 'Accessibility for forms'],
      },
      {
        title: 'Routing and navigation',
        topics: ['React Router setup', 'Dynamic and nested routes', 'Route parameters', 'Scroll and page titles'],
      },
      {
        title: 'Data from a server',
        topics: ['Fetching in effects', 'Loading, empty and error states', 'Pagination and search', 'Caching basics'],
      },
      {
        title: 'Shipping a React app',
        topics: ['Vite project structure', 'Environment variables', 'Performance basics', 'Deploying to Netlify or Vercel'],
      },
    ],
    outcomes: [
      'Break any design into a sensible component tree',
      'Manage state without the app turning into a tangle',
      'Build a multi-page React app with real routing',
      'Deploy a production build clients can visit',
    ],
    projects: ['A movie browser with search and detail pages', 'A dashboard with charts and filters', 'A multi-page business site'],
    tools: ['Vite', 'React Router', 'React DevTools', 'Vercel'],
    requirements: ['Solid JavaScript, including array methods and async/await'],
    nextUp: ['full-stack-web-development', 'database-sql'],
  },
  {
    slug: 'frontend-web-development',
    title: 'Frontend Web Development',
    level: 'Beginner to Intermediate',
    levelRank: 2,
    duration: '16 weeks',
    format: 'Online, live classes + recordings',
    description:
      'The complete frontend path — HTML, CSS, JavaScript and React taught as one continuous track.',
    intro:
      'This is the guided route for someone starting from zero who wants to be employable as a frontend developer. It covers the same ground as the individual courses, but in one sequence, with a single portfolio built up across the whole track.',
    learn: [
      'Responsive UI development',
      'Component architecture',
      'Git version control workflow',
      'Deploying real projects',
    ],
    modules: [
      {
        title: 'Foundations',
        topics: ['Semantic HTML', 'CSS layout with Flexbox and Grid', 'Responsive, mobile-first design', 'Design handoff basics'],
      },
      {
        title: 'JavaScript for interfaces',
        topics: ['Core language', 'DOM and events', 'Async and fetch', 'Working with JSON APIs'],
      },
      {
        title: 'React',
        topics: ['Components and hooks', 'Routing', 'Forms and validation', 'State patterns'],
      },
      {
        title: 'Tooling and workflow',
        topics: ['Git and GitHub', 'npm and Vite', 'Tailwind CSS', 'Code reviews'],
      },
      {
        title: 'Quality',
        topics: ['Accessibility essentials', 'Performance and image optimisation', 'Cross-browser testing', 'SEO basics for developers'],
      },
      {
        title: 'Portfolio and freelance readiness',
        topics: ['Building a portfolio site', 'Writing a project case study', 'Setting up Upwork and Fiverr profiles', 'Pricing your first jobs'],
      },
    ],
    outcomes: [
      'Turn a design or a rough idea into a working, responsive website',
      'Work comfortably with Git, npm and a modern build tool',
      'Ship three portfolio projects you can show to clients or employers',
      'Apply for junior frontend roles or start taking freelance work',
    ],
    projects: ['A responsive multi-page business site', 'A React app with live API data', 'Your own portfolio site'],
    tools: ['VS Code', 'Git and GitHub', 'Vite', 'Tailwind CSS', 'Figma'],
    requirements: ['Basic computer skills', 'Around 8 hours a week'],
    nextUp: ['full-stack-web-development', 'git-github'],
  },
  {
    slug: 'full-stack-web-development',
    title: 'Full Stack Web Development',
    level: 'Intermediate to Advanced',
    levelRank: 3,
    duration: '20 weeks',
    format: 'Online, live classes + recordings',
    description:
      'Go past the browser — build the server, the database and the deployment behind a real product.',
    intro:
      'A full stack developer can take an idea all the way to a running product. This course adds the server side to your frontend skills: APIs, databases, authentication and getting the whole thing live.',
    learn: [
      'Frontend and backend together',
      'Databases and REST APIs',
      'Authentication and authorisation',
      'Deploying complete applications',
    ],
    modules: [
      {
        title: 'Backend foundations',
        topics: ['How servers and HTTP work', 'Node.js and Express', 'Routing and middleware', 'Environment configuration'],
      },
      {
        title: 'Designing an API',
        topics: ['REST principles', 'Request validation', 'Status codes and error shapes', 'Documenting endpoints'],
      },
      {
        title: 'Databases',
        topics: ['Relational modelling', 'SQL queries and joins', 'Migrations and seeding', 'Connecting a database to an API'],
      },
      {
        title: 'Authentication and security',
        topics: ['Password hashing', 'Sessions and JWTs', 'Roles and permissions', 'Common vulnerabilities and how to close them'],
      },
      {
        title: 'Connecting the frontend',
        topics: ['Calling your own API from React', 'Protected routes', 'File uploads', 'Payments and third-party services'],
      },
      {
        title: 'Deployment and operations',
        topics: ['Hosting the API and database', 'Environment variables and secrets', 'Logging and error tracking', 'Backups and going live'],
      },
    ],
    outcomes: [
      'Design and build a REST API backed by a real database',
      'Add secure login and role-based access to an application',
      'Connect a React frontend to your own backend',
      'Deploy and maintain a complete application in production',
    ],
    projects: ['A booking system with admin login', 'An inventory app with reports', 'A full stack capstone of your choice'],
    tools: ['Node.js', 'Express', 'PostgreSQL or SQL Server', 'Git', 'Render or Railway'],
    requirements: ['React and JavaScript experience', 'Comfort with the command line'],
    nextUp: ['database-sql', 'csharp-dotnet'],
  },
  {
    slug: 'csharp-dotnet',
    title: 'C# and .NET',
    level: 'Intermediate',
    levelRank: 2,
    duration: '12 weeks',
    format: 'Online, live classes + recordings',
    description:
      'Object-oriented programming and application development with C# and the .NET ecosystem.',
    intro:
      'C# and .NET run a large share of the business software around us — ERPs, point-of-sale systems and internal tools. This course teaches the language properly, then puts it to work building web APIs and desktop applications.',
    learn: [
      'C# language fundamentals',
      'Object-oriented programming',
      '.NET project structure',
      'Building web and desktop apps',
    ],
    modules: [
      {
        title: 'C# fundamentals',
        topics: ['Types, variables and control flow', 'Methods and parameters', 'Collections and LINQ basics', 'Exception handling'],
      },
      {
        title: 'Object-oriented programming',
        topics: ['Classes and objects', 'Inheritance and interfaces', 'Encapsulation and properties', 'Composition over inheritance'],
      },
      {
        title: 'Working with data',
        topics: ['LINQ in depth', 'Entity Framework Core', 'Migrations', 'Repository patterns'],
      },
      {
        title: 'ASP.NET Core Web API',
        topics: ['Controllers and routing', 'Dependency injection', 'Model validation', 'Authentication with Identity'],
      },
      {
        title: 'Desktop applications',
        topics: ['WinForms or WPF basics', 'Data binding', 'Reports and printing', 'Packaging for install'],
      },
      {
        title: 'Professional practice',
        topics: ['Unit testing with xUnit', 'Debugging in Visual Studio', 'Project structure and layering', 'Publishing and deployment'],
      },
    ],
    outcomes: [
      'Write well-structured, object-oriented C#',
      'Build a REST API with ASP.NET Core and Entity Framework',
      'Create a desktop application for a small business',
      'Work on an existing .NET codebase without being lost',
    ],
    projects: ['A point-of-sale desktop app', 'An ASP.NET Core inventory API', 'A reporting tool with printable output'],
    tools: ['Visual Studio', '.NET SDK', 'Entity Framework Core', 'SQL Server'],
    requirements: ['Programming basics in any language'],
    nextUp: ['database-sql', 'software-development-fundamentals'],
  },
  {
    slug: 'flutter-dart',
    title: 'Flutter & Dart',
    level: 'Intermediate',
    levelRank: 2,
    duration: '12 weeks',
    format: 'Online, live classes + recordings',
    description:
      'Build real Android and iOS apps from one codebase, using the Dart language.',
    intro:
      'Flutter lets one developer ship an app to both Android and iOS from a single codebase, which is why small teams and freelancers pick it. This course teaches Dart properly first, then builds three complete apps you can put on your phone.',
    learn: [
      'The Dart language from scratch',
      'Widgets, layout and navigation',
      'State management',
      'Publishing to the Play Store',
    ],
    modules: [
      {
        title: 'The Dart language',
        topics: ['Variables, types and null safety', 'Functions and classes', 'Collections and generics', 'Futures, async and streams'],
      },
      {
        title: 'Flutter foundations',
        topics: ['Everything is a widget', 'Stateless and stateful widgets', 'Rows, columns and constraints', 'Hot reload and the widget inspector'],
      },
      {
        title: 'Building interfaces',
        topics: ['Material and Cupertino components', 'Lists, grids and scrolling', 'Forms and validation', 'Themes, dark mode and fonts'],
      },
      {
        title: 'Navigation and state',
        topics: ['Routes and arguments', 'setState and lifting state', 'Provider and Riverpod', 'Keeping state across screens'],
      },
      {
        title: 'Data and devices',
        topics: ['Calling REST APIs', 'Local storage and SQLite', 'Firebase authentication', 'Camera, location and notifications'],
      },
      {
        title: 'Shipping the app',
        topics: ['App icons and splash screens', 'Signing an Android build', 'Play Store listing and release', 'Notes on the App Store and a Mac'],
      },
    ],
    outcomes: [
      'Write Dart confidently, including async code and null safety',
      'Build a multi-screen app with navigation and shared state',
      'Connect an app to a live API and a local database',
      'Sign and publish an Android app to the Play Store',
    ],
    projects: ['A task manager with local storage', 'A weather app on a live API', 'A small shop app with a cart'],
    tools: ['Flutter SDK', 'Dart', 'Android Studio', 'VS Code', 'Firebase'],
    requirements: ['Programming basics in any language', 'A computer that can run Android Studio'],
    demo: { label: 'Try the three demo apps', to: '/portfolio/flutter-apps' },
    nextUp: ['full-stack-web-development', 'database-sql'],
  },
  {
    slug: 'database-sql',
    title: 'Databases and SQL',
    level: 'Beginner to Intermediate',
    levelRank: 2,
    duration: '6 weeks',
    format: 'Online, live classes + recordings',
    description:
      'Understand how real applications store, relate and query their data.',
    intro:
      'Almost every application problem eventually turns into a data problem. This course covers designing a schema that will not hurt you later, and writing queries that answer real business questions.',
    learn: [
      'Relational database design',
      'Writing SQL queries',
      'Joins and relationships',
      'Connecting databases to apps',
    ],
    modules: [
      {
        title: 'Relational thinking',
        topics: ['Tables, rows and columns', 'Primary and foreign keys', 'One-to-many and many-to-many', 'Normalisation in plain language'],
      },
      {
        title: 'Querying',
        topics: ['SELECT, WHERE, ORDER BY', 'Aggregates and GROUP BY', 'Subqueries', 'Common table expressions'],
      },
      {
        title: 'Joins',
        topics: ['Inner and outer joins', 'Self joins', 'Joining three or more tables', 'Avoiding accidental duplicates'],
      },
      {
        title: 'Changing data',
        topics: ['INSERT, UPDATE, DELETE', 'Transactions', 'Constraints and defaults', 'Soft deletes and audit columns'],
      },
      {
        title: 'Performance',
        topics: ['Indexes and when they help', 'Reading a query plan', 'Common slow-query mistakes', 'Pagination that scales'],
      },
      {
        title: 'Databases in applications',
        topics: ['Connecting from Node or .NET', 'Parameterised queries and SQL injection', 'Migrations', 'Backups and restores'],
      },
    ],
    outcomes: [
      'Design a schema for a real business, not a textbook example',
      'Write joins and aggregate queries with confidence',
      'Find and fix a slow query',
      'Connect a database safely to an application',
    ],
    projects: ['A school management schema', 'A sales reporting query set', 'A migration from a spreadsheet to a database'],
    tools: ['PostgreSQL or SQL Server', 'DBeaver', 'SQL Server Management Studio'],
    requirements: ['No prior database experience needed'],
    nextUp: ['full-stack-web-development', 'csharp-dotnet'],
  },
  {
    slug: 'git-github',
    title: 'Git and GitHub',
    level: 'Beginner',
    levelRank: 1,
    duration: '3 weeks',
    format: 'Online, live classes + recordings',
    description:
      'The version control workflow every development team expects you to already know.',
    intro:
      'Git is the one tool that appears in every developer job, on every team, in every stack. This short course makes it routine instead of frightening — including how to get out of trouble when something goes wrong.',
    learn: [
      'Git fundamentals',
      'Branching and merging',
      'Collaborating on GitHub',
      'Real team workflows',
    ],
    modules: [
      {
        title: 'Git basics',
        topics: ['Repositories, staging and commits', 'Writing useful commit messages', 'Viewing history', 'Ignoring files'],
      },
      {
        title: 'Branching',
        topics: ['Creating and switching branches', 'Merging', 'Resolving conflicts', 'Rebasing and when not to'],
      },
      {
        title: 'GitHub',
        topics: ['Remotes, push and pull', 'Pull requests and reviews', 'Issues and project boards', 'Protecting the main branch'],
      },
      {
        title: 'Getting out of trouble',
        topics: ['Undoing commits safely', 'Stash and cherry-pick', 'Recovering lost work with reflog', 'Fixing a bad merge'],
      },
      {
        title: 'Team workflow',
        topics: ['Feature branch workflow', 'Keeping a clean history', 'Tags and releases', 'GitHub Actions for a simple deploy'],
      },
    ],
    outcomes: [
      'Use Git daily without fear of losing work',
      'Collaborate through pull requests and code review',
      'Recover from mistakes instead of re-cloning the repo',
      'Present a clean GitHub profile to employers',
    ],
    projects: ['A collaborative repo with branches and pull requests', 'An automatic deploy on every push'],
    tools: ['Git', 'GitHub', 'VS Code'],
    requirements: ['Any programming experience'],
    nextUp: ['frontend-web-development'],
  },
  {
    slug: 'software-development-fundamentals',
    title: 'Software Development Fundamentals',
    level: 'Beginner',
    levelRank: 1,
    duration: '6 weeks',
    format: 'Online, live classes + recordings',
    description:
      'The problem-solving foundation that makes every language afterwards easier to learn.',
    intro:
      'Most people who struggle with programming are not struggling with syntax — they are struggling with how to break a problem down. This course builds that skill first, so whichever language you pick next comes much faster.',
    learn: [
      'Programming logic and problem solving',
      'Data structures basics',
      'Clean coding habits',
      'Planning a project before you build it',
    ],
    modules: [
      {
        title: 'How computers think',
        topics: ['Input, process, output', 'Variables and state', 'Conditionals and loops as building blocks', 'Tracing code by hand'],
      },
      {
        title: 'Problem decomposition',
        topics: ['Breaking a task into steps', 'Pseudocode and flowcharts', 'Edge cases', 'Testing your own logic'],
      },
      {
        title: 'Data structures',
        topics: ['Arrays and lists', 'Dictionaries and maps', 'Stacks and queues', 'Choosing the right structure'],
      },
      {
        title: 'Algorithms in practice',
        topics: ['Searching and sorting', 'Counting and grouping', 'Big-O in plain terms', 'Solving practice problems'],
      },
      {
        title: 'Clean code',
        topics: ['Naming things well', 'Small functions', 'Comments that earn their place', 'Reading code written by others'],
      },
      {
        title: 'Planning a project',
        topics: ['Requirements in plain language', 'Sketching screens and data', 'Estimating effort', 'Working in small increments'],
      },
    ],
    outcomes: [
      'Break an unfamiliar problem into steps you can actually code',
      'Choose sensible data structures for a task',
      'Write code that another person can read next month',
      'Plan a small project before writing a line of it',
    ],
    projects: ['A console-based bill splitter', 'A text-based inventory tracker', 'A written project plan for your own idea'],
    tools: ['VS Code', 'Pen and paper'],
    requirements: ['No experience at all — this is the true starting point'],
    nextUp: ['html-css', 'javascript'],
  },
]

export function getCourse(slug) {
  return courses.find((c) => c.slug === slug)
}
