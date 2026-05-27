import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const useAuthRegister = () => {
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();
	const createAccount = ({ formData }) => {
		setLoading(true);
		return setTimeout(async () => {
			const checkResponse = await fetch(
				`http://localhost:3000/users?email=${formData.email}`,
			);
			const existingUsers = await checkResponse.json();

			if (existingUsers.length > 0) {
				alert("⚠️ Alamat email ini sudah terdaftar!");
				setLoading(false);
				return;
			}

			const response = await fetch("http://localhost:3000/users", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(formData),
			});

			const dataResponse = await response.json();

			if (response.ok) {
				const dataToSubmit = {
					id: dataResponse.id,
					email: formData.email,
					password: formData.password,
				};
				localStorage.setItem("logged_user", JSON.stringify(dataToSubmit));
				alert("🎉Akun Berhasil Dibuat");
				return navigate("/");
			}
		}, 900);
	};
	return { loading, createAccount, setLoading };
};
