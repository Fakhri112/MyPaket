import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
		transactionHistory: [],
	});

	const navigate = useNavigate();
	const { loading, setLoading, createAccount } = useAuthRegister();
	useTitle("Buat Akun - MyPaket");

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
		<RegisterComponent
			handleChange={handleChange}
			handleSubmit={handleSubmit}
			loading={loading}
			formData={formData}
		/>
	);
}

export default RegisterPage;
