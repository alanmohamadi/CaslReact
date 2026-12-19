import { Route, Routes } from "react-router-dom";
import RootLayout from "./components/partial/mainLayout";
import Login from "./Login/page";

function App() {

  return (
    <RootLayout>
      <Routes>

        <Route path="/Login" element={<Login/>}/>

      </Routes>
    </RootLayout>
  )
}

export default App;

