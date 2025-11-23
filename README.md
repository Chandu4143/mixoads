# Mixo Ads Dashboard

A modern, responsive dashboard for managing advertising campaigns, built with Next.js and Tailwind CSS.

## Features

- **Campaign Overview**: View a list of all campaigns with key metrics.
- **Campaign Details**: Deep dive into specific campaign performance.
- **Insights**: Visualizations of campaign data (Impressions, Clicks, Conversions, etc.).
- **Responsive Design**: Optimized for desktop and mobile viewing.
- **Real-time Data**: Fetches data from a live backend API.

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/) 
- **Icons**: [Lucide React](https://lucide.dev/)
- **HTTP Client**: [Axios](https://axios-http.com/)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/mixoads.git
   cd mixoads
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Vercel (Recommended)

1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com) and sign up/login.
3. Click **Add New > Project**.
4. Import your `mixoads` repository.
5. Click **Deploy**.

Vercel will automatically detect the Next.js configuration and deploy your application.

### Netlify

1. Push your code to GitHub.
2. Log in to [Netlify](https://www.netlify.com/).
3. Click **Add new site > Import an existing project**.
4. Select GitHub and choose your repository.
5. Build settings should be automatically detected:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next` (Netlify handles Next.js automatically with the Essential Next.js plugin)
6. Click **Deploy site**.

## Project Structure

```
src/
├── app/              # App Router pages and layouts
│   ├── campaigns/    # Campaign related routes
│   └── ...
├── components/       # Reusable UI components
├── lib/              # Utility functions and API clients
├── types/            # TypeScript definitions
└── ...
```

## API Integration

This dashboard integrates with the Mixo Ads Backend API.
- Base URL: `https://mixo-fe-backend-task.vercel.app`

## License

[MIT](LICENSE)
