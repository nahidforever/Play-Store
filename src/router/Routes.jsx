import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import Homepage from "../pages/Homepage/Homepage";
import Apps from "../pages/Apps/Apps";
import InstallApps from "../pages/InstallApps/InstallApp";
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage";
import AppDetails from "../pages/AppDetails/AppDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        element: <Homepage></Homepage>,
      },
      {
        path: "/apps",
        element: <Apps></Apps>,
      },
      {
        path: "/apps/:id",
        element: <AppDetails></AppDetails>,
      },
      {
        path: "/installedApps",
        element: <InstallApps></InstallApps>,
      },
    ],
    errorElement: <NotFoundPage></NotFoundPage>,
  },
]);
