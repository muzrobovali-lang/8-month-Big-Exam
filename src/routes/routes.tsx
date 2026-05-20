import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/home";
import SignUp from "../pages/sign-up";
import SignIn from "../pages/sign-in";
import NotFound from "../pages/not-found";
import RootLayout from "../components/layouts/root-layout";
import Profile from "../components/Profile";
import EditProfile from "../components/EditProfile";
import ChangePassword from "../components/ChangePasword";
import Books from "../pages/books";
import Favorites from "../pages/favorites";
import Authors from "../pages/authors";

export const routes = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      { path: "books", element: <Books /> },
      { path: "favorites", element: <Favorites /> },
      { path: "authors", element: <Authors /> },
      {
        path: "/about",
      },
      { path: "profile", element: <Profile /> },
      { path: "/profile/edit", element: <EditProfile /> },
      { path: "/profile/change-password", element: <ChangePassword /> },
    ],
  },
  { path: "sign-up", element: <SignUp /> },
  { path: "sign-in", element: <SignIn /> },
  { path: "*", element: <NotFound /> },
]);
