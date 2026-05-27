import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTitle } from "../utils/hook/useTitle";
import { LoginComponenet } from "../components/auth/LoginComponenet";
import { useAuthLogin } from "../utils/hook/useAuthLogin";

function LoginPage() {
	const [email, setEmail] = useState("admin@gmail.com");
	const [password, setPassword] = useState("");
	useTitle("Masuk - MyPaket");
	const { authAccount } = useAuthLogin();
	const navigate = useNavigate();

	useEffect(() => {
		if (localStorage.getItem("logged_user")) return navigate("/");
	}, []);

	const handleSubmit = async (e) => {
		e.preventDefault();
		authAccount({ email, password });
	};

	return (
		<>
			{!localStorage.getItem("logged_user") && (
				<LoginComponenet
					handleSubmit={handleSubmit}
					email={email}
					setEmail={(data) => setEmail(data)}
					password={password}
					setPassword={(data) => setPassword(data)}
				/>
			)}
		</>
	);
}

export default LoginPage;
