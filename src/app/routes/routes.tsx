import { ROUTE_URL } from "../core/constants/coreUrl";
import PrivateRoute from "./PrivateRoutes";
import { ScrollRestoration } from "react-router-dom";

import Login from "../../pages/Login/Login";
import Dashboard from "../../pages/Dashboard/Dashboard";
import JobsPage from "../../pages/Jobs/Jobs";
import PlacementReportsPage from "../../pages/PlacementReports/PlacementReports";
import WorkFairPage from "../../pages/WorkFair/WorkFair";

// import Login from '@/pages/Login/Login';
// import Dashboard from '@/pages/Dashboard/Dashboard';

// import Society from '@/pages/Society/Society';
// import LiveEvent from '@/pages/LiveEvent/LiveEvent';
// import Tasks from '@/pages/Tasks/Tasks';

export const authProtectedRoutes = [
  {
    element: (
      <>
        {/* <Layout> */}
        <ScrollRestoration />
        <PrivateRoute />
        {/* </Layout> */}
      </>
    ),
    children: [
      {
        path: ROUTE_URL.dashboard,
        element: (
          <>
            <Dashboard />
          </>
        ),
      },

      {
        path: ROUTE_URL.jobs,
        element: (
          <>
            <JobsPage />
          </>
        ),
      },
      {
        path: ROUTE_URL.placement_reports,
        element: (
          <>
            <PlacementReportsPage />
          </>
        ),
      },
      {
        path: ROUTE_URL.work_fair,
        element: (
          <>
            <WorkFairPage />
          </>
        ),
      },
    ],
  },
  {
    path: ROUTE_URL.login,
    element: <Login />,
  },
];

export const authRoutes = [];
