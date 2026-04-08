import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import Homepage from "../pages/Homepage/Homepage";
import Apps from "../pages/Apps/Apps";
import InstallApps from "../pages/InstallApps/InstallApp";
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage";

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
        path: "/installedApps",
        element: <InstallApps></InstallApps>,
      },
    ],
    errorElement: <NotFoundPage></NotFoundPage>,
  },
]);
