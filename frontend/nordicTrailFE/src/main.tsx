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
import { AuthProvider as OidcProvider } from "react-oidc-context";
import { WebStorageStateStore, type User, type UserManagerSettings } from "oidc-client-ts";

//savedtrailsprovider in rpotectetroute, andeers calls naar BE zonder deftige jwt token
const browserRouter = createBrowserRouter([
  {
    element: (
      <ProtectedRoute>
        <SavedTrailsProvider>
          <RootLayout />
        </SavedTrailsProvider>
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
        element: <CampingSpotCreatingPage />,
      },
      {
        path: "/campings/:campingSpotId",
        element: <CampingSpotDetailPage />,
      },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
]);

const queryClient = new QueryClient();


const oidcSettings: UserManagerSettings = {
  authority: import.meta.env.VITE_OIDC_AUTHORITY,
  client_id: import.meta.env.VITE_OIDC_CLIENT_ID,
  redirect_uri: import.meta.env.VITE_OIDC_REDIRECT_URI,
  post_logout_redirect_uri: import.meta.env.VITE_OIDC_POST_LOGOUT_REDIRECT_URI,
  response_type: "code",
  scope:
    "openid profile roles catalog.api.read catalog.api.write community.api.write",
  monitorSession: false,
  automaticSilentRenew: true, // necessary for silent token renewal so if user goes to page it doesnt go to login page, but silently renews token in background
  userStore: new WebStorageStateStore({ store: window.localStorage }), // oidc client needs to store some state, like tokens, in local storage to work properly
};

//saves where user wanted to go after login, and also cleans up url 
const onSigninCallback = (user: User | void) => {
  // url cleaningup
  window.history.replaceState({}, document.title, window.location.pathname);

  // url state
  const returnTo =
    user?.state && typeof user.state === "string" ? user.state : "/";

  // navigate
  browserRouter.navigate(returnTo);
};


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <OidcProvider {...oidcSettings} onSigninCallback={onSigninCallback}>
      <QueryClientProvider client={queryClient}>        
            <RouterProvider router={browserRouter} />        
      </QueryClientProvider>
    </OidcProvider>
  </StrictMode>,
);

