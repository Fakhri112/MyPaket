import React, { useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import { Link, replace, useNavigate } from "react-router-dom";

function LoginPage() {
	const [email, setEmail] = useState("admin@gmail.com");
	const [password, setPassword] = useState("");

	const handleSubmit = async (e) => {
		e.preventDefault();
		const checkResponse = await fetch(
			`http://localhost:3000/users?email=${email}`,
		);

		const existingUsers = await checkResponse.json();

		if (existingUsers.length <= 0 || existingUsers[0].password == password)
			return alert("Email atau Password salah 😐");
		const dataToSubmit = {
			email,
			password,
			id: existingUsers[0].id,
		};
		localStorage.setItem("logged_user", JSON.stringify(dataToSubmit));
		window.location.replace("/");
	};

	return (
		<Box className="bg-[#EEEEEE] min-h-screen flex items-center justify-center p-4">
			<Container maxWidth="xs">
				<Paper
					elevation={3}
					className="p-8 md:p-10 rounded-2xl bg-white shadow-xl flex flex-col items-center">
					<div className="text-center mb-8">
						<Typography
							variant="h4"
							component="h1"
							className="font-extrabold text-[#1F6F5F] tracking-tight mb-2">
							Selamat Datang
						</Typography>
						<Typography variant="body2" className="text-gray-500">
							Silakan masuk ke akun Anda untuk melanjutkan
						</Typography>
					</div>

					<Box component="form" className="w-full space-y-6">
						<TextField
							label="Alamat Email"
							variant="outlined"
							fullWidth
							required
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							sx={{
								"& .MuiOutlinedInput-root": {
									"&.Mui-focused fieldset": { borderColor: "#2FA084" },
								},
								"& .MuiInputLabel-root.Mui-focused": { color: "#2FA084" },
							}}
						/>

						<TextField
							label="Kata Sandi"
							variant="outlined"
							fullWidth
							required
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							sx={{
								"& .MuiOutlinedInput-root": {
									"&.Mui-focused fieldset": { borderColor: "#2FA084" },
								},
								"& .MuiInputLabel-root.Mui-focused": { color: "#2FA084" },
							}}
						/>
						<div className="text-center mt-2">
							<Typography variant="body2" className="text-gray-500 font-medium">
								Belum punya akun?{" "}
								<Link
									to="/register"
									className="text-[#2FA084] font-bold hover:text-[#1F6F5F] underline transition-colors duration-200">
									Buat di sini
								</Link>
							</Typography>
						</div>
						<Button
							onClick={handleSubmit}
							type="submit"
							variant="contained"
							fullWidth
							className="bg-[#2FA084] hover:bg-[#6FCF97] text-white font-bold py-3 px-4 rounded-xl normal-case text-base shadow-md hover:shadow-lg transition-all duration-300"
							sx={{
								"&:hover": { backgroundColor: "#6FCF97" },
							}}>
							Masuk
						</Button>
					</Box>
				</Paper>
			</Container>
		</Box>
	);
}

export default LoginPage;
