import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTitle } from "../utils/hook/useTitle";
import { RegisterComponent } from "../components/auth/RegisterComponent";
import { useAuthRegister } from "../utils/hook/useAuthRegister";

function RegisterPage() {
	const [formData, setFormData] = useState({
		email: "",
		password: "",
		fullName: "",
		nickname: "",
		handphone: "",
		gender: "",
		address: "",
	});
	const navigate = useNavigate();
	const { loading, createAccount } = useAuthRegister();
	useTitle("Buat Akun - MyPaket");

	useEffect(() => {
		if (localStorage.getItem("logged_user")) return navigate("/");
	}, []);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		createAccount({ formData });
	};

	return (
		<>
			{!localStorage.getItem("logged_user") && (
				<RegisterComponent
					handleChange={handleChange}
					handleSubmit={handleSubmit}
					loading={loading}
					formData={formData}
				/>
			)}
		</>
	);
}

export default RegisterPage;
