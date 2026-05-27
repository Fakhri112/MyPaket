import React, { useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import { Link, replace, useNavigate } from "react-router-dom";
import { useTitle } from "../utils/hook/useTitle";
import { LoginComponenet } from "../components/auth/LoginComponenet";
import { useAuthLogin } from "../utils/hook/useAuthLogin";

function LoginPage() {
	const [email, setEmail] = useState("admin@gmail.com");
	const [password, setPassword] = useState("");
	useTitle("Masuk - MyPaket");
	const { authAccount } = useAuthLogin();

	const handleSubmit = async (e) => {
		e.preventDefault();
		authAccount({ email, password });
	};

	return (
		<LoginComponenet
			handleSubmit={handleSubmit}
			email={email}
			setEmail={(data) => setEmail(data)}
			password={password}
			setPassword={(data) => setPassword(data)}
		/>
	);
}

export default LoginPage;
