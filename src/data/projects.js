import site from "./site.json";

// Delivered client projects. Live links and screenshots are set in site.json.
const LIST = [
  {
    "slug": "cuztory",
    "name": "Cuztory",
    "kind": "E-commerce website",
    "summary": "A custom online store with an admin panel and automated order processing, built for the client.",
    "features": [
      "Custom e-commerce storefront",
      "Admin panel for products and inventory",
      "Automated order processing",
      "Logistics workflow",
      "700+ orders processed",
      "100K+ unique visitors",
      "₹6L+ revenue generated"
    ],
    "how": [
      [
        "Browse",
        "Shoppers explore products on the storefront."
      ],
      [
        "Order",
        "They place an order online."
      ],
      [
        "Process",
        "The order flows into the admin panel for processing and delivery."
      ]
    ],
    "note": ""
  },
  {
    "slug": "nutri-uta",
    "name": "Nutri-Uta",
    "kind": "Meal planner web app",
    "summary": "A daily Indian meal planner that suggests meals with portions made for each user and shows the nutrition of every plate.",
    "features": [
      "Breakfast, lunch and dinner suggestions",
      "Portions suited to you",
      "Nutrition shown for every plate",
      "Meal calendar and planner",
      "Cuisine and food style choices",
      "Separate setup for gym goals",
      "Sign in with Google"
    ],
    "how": [
      [
        "Sign in with Google",
        "No password to remember."
      ],
      [
        "Set up your profile",
        "Answer a few questions on age, height, weight and goal."
      ],
      [
        "Pick your food style",
        "Choose the cuisine you like to eat."
      ],
      [
        "See your meals",
        "Get breakfast, lunch and dinner with portions worked out for you."
      ],
      [
        "Plan your days",
        "Use the meal planner, AI day planner and calendar to plan and track."
      ]
    ],
    "note": "Nutrition numbers in the app are estimates, not medical advice."
  },
  {
    "slug": "ats-resume-intelligence",
    "name": "ATS Resume Intelligence",
    "kind": "AI resume checker",
    "summary": "A web app that scores a resume against a job description and shows what to fix.",
    "features": [
      "Eight scores, from ATS readability to recruiter readiness",
      "Each job requirement marked met, partly met or missing",
      "Weak sentences quoted with a better version",
      "Prioritised fix list and action plan",
      "Improved resume in PDF and Word",
      "Human-assisted career service"
    ],
    "how": [
      [
        "Upload",
        "Add your resume as PDF, Word, text or a clear photo, up to 5 MB, and paste the job description or name the role."
      ],
      [
        "Pay",
        "Pay securely with Razorpay. The first two plans need no account."
      ],
      [
        "Read your report",
        "It opens in the browser in about a minute and can be downloaded as a PDF."
      ]
    ],
    "note": ""
  },
  {
    "slug": "surprise4u",
    "name": "Surprise4U",
    "kind": "Digital gift web app",
    "summary": "A web app where people create an interactive birthday surprise and share it as a link.",
    "features": [
      "Scratch card and age reveal",
      "Cake cutting with confetti",
      "Developing photo memory card",
      "Background music",
      "Typewriter-style letter",
      "Share with one link"
    ],
    "how": [
      [
        "Enter the names",
        "Add your name and the birthday person's name, and choose a theme."
      ],
      [
        "Pick the music",
        "Paste a YouTube song link to play in the background."
      ],
      [
        "Write your letter",
        "Your message is typed out letter by letter."
      ],
      [
        "Add a photo",
        "It appears as a memory photo booth print."
      ],
      [
        "Preview, pay and share",
        "Test it, pay ₹49 once, then share the private link or QR code."
      ]
    ],
    "note": ""
  },
  {
    "slug": "kalki-motors",
    "name": "Kalki Motors",
    "kind": "Service booking portal",
    "summary": "A two-wheeler sales and doorstep service booking portal for many brands.",
    "features": [
      "Service booking with live location",
      "Instant notifications on each booking",
      "Admin dashboard for bookings and services",
      "Multi-brand support"
    ],
    "how": [
      [
        "Choose",
        "The customer picks the service for their vehicle."
      ],
      [
        "Book",
        "They share their location and book."
      ],
      [
        "Manage",
        "The business gets notified and handles it from the dashboard."
      ]
    ],
    "note": ""
  }
];

export const PROJECTS = LIST.map((p) => ({ ...p, ...site.projects[p.slug] }));

export const ownership = (p) =>
  p.maintainedByUs
    ? "Delivered to the client. Hosted and maintained by Vision Reality."
    : "Built and delivered to the client. Owned and run by the client.";
