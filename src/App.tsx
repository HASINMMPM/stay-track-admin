
import { Route, Routes } from "react-router";
import Layout from "./Layout";
import ErrorFile from "./pages/ErrorFile";
import Dashboard from "./pages/Dashboard";
import Properties from "./pages/Properties";
import RequestBuilding from "./pages/RequestBuilding";
import Owners from "./pages/Owners";
import AuthForm from "./pages/Login";
const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="*" element={<ErrorFile />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/request-building" element={<RequestBuilding />} />
        <Route path="/owners" element={<Owners />} />
        <Route path="/login" element={<AuthForm />} />
      </Route>
    </Routes>
  );
};

export default App;