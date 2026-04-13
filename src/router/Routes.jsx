import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import HomePage from "../Pages/HomePage/HomePage";
import Apps from "../Pages/Apps/Apps";
import InstallApps from "../Pages/installApps/InstallApps";
import NotFoundPage from "../Pages/NotFoundPage/NotFoundPage";
import AppDetails from "../Pages/appDetails/AppDetails";
import Dashboard from "../Pages/dashboard/Dashboard";

export const router = createBrowserRouter(
  [
    {
      path:'/',
      element: <RootLayout></RootLayout>,
      children: [
        {
          // path:'/',
          index: true,
          element: <HomePage></HomePage>,
          loader:()=>fetch("/data.json")
        },
        {
          path:'/apps',
          
          element: <Apps></Apps>,
        },
        {
            path:"/apps/:id",
            element:<AppDetails></AppDetails>,

        },
        {
          path:'/installedApps',
          
          element: <InstallApps></InstallApps>,
        },
        {
          path:'/dashboard',
          
          element: <Dashboard></Dashboard>,
        },
      ],
      errorElement: <NotFoundPage></NotFoundPage>
    },
    
  ]
);