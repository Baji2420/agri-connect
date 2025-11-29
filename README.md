# AgriConnect - Farm to Table Marketplace

AgriConnect is a modern, full-stack web application that connects rural farmers and entrepreneurs directly with global customers. It provides a platform for farmers to list their value-added products (like honey, jams, and crafts) and for buyers to discover and purchase unique, high-quality goods.

This project is built with a modern tech stack designed for performance, scalability, and a great developer experience.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Component Library**: [ShadCN UI](https://ui.shadcn.com/)
- **Backend & Database**: [Firebase](https://firebase.google.com/) (Authentication, Firestore)
- **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit) (with Google Gemini)

---

## Local Development Setup

To get this project running on your local machine, follow these steps.

### Prerequisites

- **Node.js**: Version 20.x or higher. You can download it from [nodejs.org](https://nodejs.org/).
- **npm** (or yarn/pnpm): This comes with Node.js.

### 1. Install Dependencies

First, install all the necessary project dependencies using npm:

```bash
npm install
```

### 2. Set Up Firebase

The application relies on Firebase for authentication and database services.

1.  **Create a Firebase Project**: If you don't have one already, go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2.  **Create a Web App**: Inside your Firebase project, create a new Web App. Firebase will provide you with a configuration object.
3.  **Enable Services**:
    - Go to the **Authentication** section and enable the **Email/Password** and **Google** sign-in methods.
    - Go to the **Firestore Database** section and create a new database. Start in **test mode** for now to allow reads and writes during development.

### 3. Configure Environment Variables

The Firebase configuration keys need to be stored in an environment file.

1.  Create a file named `.env` in the root of the project.
2.  Copy the contents of your Firebase Web App configuration into it, like so:

```env
# Firebase SDK Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id

# Google AI / Genkit Configuration
# Get this from Google AI Studio: https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your-gemini-api-key
```

Replace `your-api-key`, `your-project-id`, etc., with the actual values from your Firebase project.

### 4. Run the Application

You need to run two separate processes for full functionality: the Next.js frontend and the Genkit AI server.

**To run the Next.js development server:**

```bash
npm run dev
```

This will start the main application on [http://localhost:9002](http://localhost:9002).

**To run the Genkit development server (for AI features):**

In a separate terminal, run:

```bash
npm run genkit:watch
```

This starts the Genkit server, which hot-reloads when you make changes to your AI flows. The Next.js app will automatically proxy requests to this server.

---

## Code Documentation

### Project Structure

-   `src/app/`: Contains all the pages and routes for the application, following the Next.js App Router structure.
    -   `src/app/(auth)/`: Auth-related pages like login and register.
    -   `src/app/dashboard/`: Pages for the user dashboard, with role-specific layouts.
    -   `src/app/layout.tsx`: The root layout of the application.
    -   `src/app/page.tsx`: The homepage.
-   `src/ai/`: All Generative AI code using Genkit.
    -   `src/ai/flows/`: Individual AI workflows (e.g., generating learning resources).
    -   `src/ai/genkit.ts`: Genkit initialization and configuration.
-   `src/components/`: Reusable React components.
    -   `src/components/ui/`: Components from the ShadCN UI library.
-   `src/firebase/`: Firebase configuration and custom hooks.
    -   `src/firebase/client-provider.tsx`: Initializes Firebase on the client side.
    -   `src/firebase/auth/use-user.tsx`: A React hook to get the current authenticated user.
-   `src/hooks/`: Custom React hooks used throughout the application.
-   `src/lib/`: Shared utilities, data, and type definitions.
    -   `src/lib/data.ts`: Mock data used for development.
    -   `src/lib/placeholder-images.json`: Manages placeholder image data.
-   `public/`: Static assets like images and fonts.

### Key Scripts

-   `npm run dev`: Starts the Next.js development server.
-   `npm run genkit:dev`: Starts the Genkit server.
-   `npm run build`: Builds the application for production.
-   `npm run start`: Starts the production server.
-   `npm run lint`: Lints the code for errors and style issues.
