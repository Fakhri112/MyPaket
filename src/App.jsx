// Import halaman-halaman yang sudah dibuat
import Home from "./pages/Home";
import LoginPage from "./pages/Login";
import viteLogo from "./assets/vite.svg";
import ProfilePage from "./pages/Profile";
import RegisterPage from "./pages/Register";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/login" element={<LoginPage />} />
				<Route path="/register" element={<RegisterPage />} />
				<Route path="/profile" element={<ProfilePage />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
