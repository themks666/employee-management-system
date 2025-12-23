import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import UserPanel from "./pages/UserPanel";

const App = () => {
  return (
		<Routes>
			<Route
				path="/"
				element={<Login />}></Route>
			<Route
				path="/user-dashboard"
				element={<UserPanel />}></Route>
			<Route
				path="/"
				element={<Login />}></Route>
		</Routes>
	);
};

export default App;