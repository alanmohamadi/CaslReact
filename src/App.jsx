// import { Route, Routes } from "react-router-dom";
// import RootLayout from "./components/partial/mainLayout";
// import Login from "./Login/page";

// function App() {

//   return (
//     <RootLayout>
//       <Routes>

//         <Route path="/Login" element={<Login/>}/>

//       </Routes>
//     </RootLayout>
//   )
// }

// export default App;





import { useEffect, useMemo, useState } from "react";
import {
  Routes,
  Route
} from "react-router-dom";

import { AbilityProvider } from "@casl/react";

import { defineAbilityFor } from "./permissions/ability";
import ProtectedRoute from "./permissions/ProtectedRoute";

import Login from "./Login/page";


import RootLayout from "./components/partial/mainLayout";
import Dashboard from "./dashboard/page";
import UsersPage from "./userPage/page";
import ReportsPage from "./reportspage/page";
import { createAdminUser } from "./utils/seedAdmin";

function App() {

  const [user] = useState(() => {
    return JSON.parse(
      localStorage.getItem("user") || "null"
    );
  });

  useEffect(() => {
    createAdminUser();
  }, [])

  const ability = useMemo(() => {
    return defineAbilityFor(user);
  }, [user]);

  return (
    <AbilityProvider value={ability}>
      <Routes>

        <Route path="/login" element={<Login />} />

        <Route element={<RootLayout />}>

          <Route path="/" element={
            <ProtectedRoute subject="Dashboard">
              <Dashboard />
            </ProtectedRoute>
          }
          />

          <Route path="/users" element={
            <ProtectedRoute subject="UserManagement">
              <UsersPage />
            </ProtectedRoute>
          }
          />

          <Route path="/reports" element={
              <ProtectedRoute subject="Reports">
                <ReportsPage />
              </ProtectedRoute>
            }
          />

        </Route>

      </Routes>

    </AbilityProvider>
  );
}


export default App