import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const rootDir = path.resolve(import.meta.dirname, "..");

function run(command) {
  console.log(`\n> ${command}`);
  execSync(command, { cwd: rootDir, stdio: "inherit" });
}

function writeIfMissing(relativePath, content) {
  const fullPath = path.join(rootDir, relativePath);
  if (existsSync(fullPath)) {
    console.log(`Skipped (already exists): ${relativePath}`);
    return;
  }

  mkdirSync(path.dirname(fullPath), { recursive: true });
  writeFileSync(fullPath, content, "utf8");
  console.log(`Created: ${relativePath}`);
}

// 1. Align @vitejs/plugin-react with shadcn@4.x peer dependency (@babel/core@^7)
//    (@vitejs/plugin-react@6.x pulls optional @babel/core@^8, causing ERESOLVE with shadcn@4.x)
const pkg = JSON.parse(readFileSync(path.join(rootDir, "package.json"), "utf8"));
if (pkg.devDependencies?.["@vitejs/plugin-react"]?.startsWith("^6")) {
  run("npm install -D @vitejs/plugin-react@^5.2.0");
}

// 2. Install runtime packages
run("npm install axios firebase @tanstack/react-query react-router-dom");

// 3. Initialize shadcn/ui for Vite (creates components.json, updates src/index.css, adds src/lib/utils.ts)
run(
  "npx --yes shadcn@latest init --template vite --preset base-nova -y --no-monorepo"
);

// 4. Create starter config files
writeIfMissing(
  "src/lib/axios.ts",
  `import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "",
  headers: {
    "Content-Type": "application/json",
  },
});
`
);

writeIfMissing(
  "src/lib/firebase.ts",
  `import { getApp, getApps, initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
`
);

writeIfMissing(
  "src/lib/queryClient.ts",
  `import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
    },
  },
});
`
);

writeIfMissing(
  "src/routes.ts",
  `import { createBrowserRouter } from "react-router-dom";
import App from "@/App";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
]);
`
);

writeIfMissing(
  ".env.example",
  `VITE_API_BASE_URL=http://localhost:3000/api

VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
`
);

// 5. Wire QueryClientProvider and RouterProvider in src/main.tsx (only if not already wired)
const mainPath = path.join(rootDir, "src/main.tsx");
if (existsSync(mainPath)) {
  const currentMain = readFileSync(mainPath, "utf8");
  if (
    !currentMain.includes("QueryClientProvider") &&
    !currentMain.includes("RouterProvider")
  ) {
    writeFileSync(
      mainPath,
      `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router-dom";
import { queryClient } from "@/lib/queryClient";
import { router } from "@/routes";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>
);
`,
      "utf8"
    );
    console.log("Updated: src/main.tsx");
  } else {
    console.log("Skipped (already configured): src/main.tsx");
  }
}

console.log(
  "\nSetup complete! Copy .env.example to .env.local and fill in your API/Firebase values."
);
