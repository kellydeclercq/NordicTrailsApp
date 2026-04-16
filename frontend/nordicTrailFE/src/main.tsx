import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from './layouts/RootLayout.tsx';
import MainPage from './pages/MainPage.tsx';
import TrailsPage from './pages/TrailsPage.tsx';
import UploadRoutePage from './pages/UploadRoutePage.tsx';
import CampSpotsPage from './pages/CampSpotsPage.tsx';
import FavoritesPage from './pages/FavoritesPage.tsx';
import AccountPage from './pages/AccountPage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import ProtectedRoute from './components/ProtectedRoute.tsx';
import TrailDetailPage from './pages/TrailDetailPage.tsx';

const browserRouter = createBrowserRouter([
  {
    // HIER zit de magie: De ProtectedRoute pakt de RootLayout in!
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
        element: <TrailDetailPage/>,
      },
      {
        path: "/upload",
        element: <UploadRoutePage />,
      },
      {
        path: "/campingspots",
        element: <CampSpotsPage />,
      },
      {
        path: "/favorites",
        element: <FavoritesPage />,
      },
      {
        path: "/account",
        element: <AccountPage />,
      },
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
        <RouterProvider router={browserRouter} />    
    </QueryClientProvider>
  </StrictMode>,
);

