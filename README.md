# CharbaghConnect: Your Community Hub for Charbagh Swat

CharbaghConnect is a web application designed to serve as a digital hub for the community of Charbagh, Swat. It connects residents and visitors with local news, businesses, tourism information, job opportunities, and community-driven support systems.

## Key Features

*   **Homepage:** A welcoming landing page that provides a snapshot of all key features and recent activities.
*   **Tourism:** A guide to local attractions, showcasing the beauty and history of the region.
*   **Business Directory:** A comprehensive directory of local businesses, from hotels and restaurants to essential services.
*   **Community Forum:** A space for residents to engage in discussions, ask questions, and connect with one another.
*   **Job Board:** A platform for local employment opportunities.
*   **Lost & Found:** A digital bulletin board to help reunite people with their lost items.
*   **Emergency Support:** Quick access to important contact numbers for emergency services.
*   **Multilingual Translation:** An AI-powered tool to translate text into English, Urdu, and Pashto, with support for other languages.

## Tech Stack

*   **Framework:** [Next.js](https://nextjs.org/) (with App Router)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
*   **AI/Generative Features:** [Genkit](https://firebase.google.com/docs/genkit)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)

## File Structure

The project follows a standard Next.js App Router structure:

```
/
├── src/
│   ├── app/                # Main application routes
│   │   ├── (page-routes)/
│   │   │   └── page.tsx      # Individual page components
│   │   ├── layout.tsx        # Root layout
│   │   └── globals.css       # Global styles and theme variables
│   │
│   ├── ai/                 # Genkit AI flows and configuration
│   │   ├── flows/            # AI-powered features (e.g., translation)
│   │   └── genkit.ts         # Genkit initialization
│   │
│   ├── components/         # Reusable React components
│   │   ├── layout/         # Header, Footer, etc.
│   │   └── ui/             # ShadCN UI components
│   │
│   └── lib/                # Shared utilities and data
│       ├── data.ts           # Mock data for the application
│       ├── placeholder-images.json # Data for placeholder images
│       └── utils.ts          # Utility functions
│
├── public/                 # Static assets (images, fonts)
├── package.json            # Project dependencies and scripts
└── next.config.ts          # Next.js configuration
```

## Getting Started

To run the project locally, follow these steps:

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002`.
