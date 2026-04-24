import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from './layouts/RootLayout.tsx';
import MainPage from './pages/MainPage.tsx';
import TrailsPage from './pages/TrailsPage.tsx';
import UploadRoutePage from './pages/UploadRoutePage.tsx';
import FavoritesPage from './pages/SavedTrailsPage.tsx';
import AccountPage from './pages/AccountPage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import ProtectedRoute from './components/ProtectedRoute.tsx';
import TrailDetailPage from './pages/TrailDetailPage.tsx';
import CampingSpotCreatingPage from './pages/CampingSpotCreatingPage.tsx';
import CampingSpotDetailPage from './pages/CampingSpotDetailPage.tsx';
import SavedTrailsProvider from './contexts/SavedTrailsContext.tsx';
import AuthProvider from './contexts/AuthContext.tsx';

const browserRouter = createBrowserRouter([
  {
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/",
        element: <MainPage />,
      },
      {
        path: "/trails",
        element: <TrailsPage />,
      },
      {
        path: "/trails/:trailId",
        element: <TrailDetailPage />,
      },
      {
        path: "/upload",
        element: <UploadRoutePage />,
      },
      {
        path: "/saved",
        element: <FavoritesPage />,
      },
      {
        path: "/account",
        element: <AccountPage />,
      },
      {
        path: "trails/:trailId/campingspots/create",
        element:<CampingSpotCreatingPage/>
      },
      {
        path: "/campings/:campingSpotId",
        element: <CampingSpotDetailPage/>
      }
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/auth", //TODO
  },
]);

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <SavedTrailsProvider>
          <RouterProvider router={browserRouter} />
        </SavedTrailsProvider>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
);

