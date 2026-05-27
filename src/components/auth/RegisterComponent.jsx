import {
	Box,
	Container,
	Paper,
	Typography,
	Button,
	MenuItem,
	TextField,
} from "@mui/material";
import { Link } from "react-router-dom";

export const RegisterComponent = ({
	formData,
	handleChange,
	loading,
	handleSubmit,
}) => {
	return (
		<>
			<Box className="bg-[#EEEEEE] min-h-screen flex items-center justify-center p-6 md:py-12">
				<Container maxWidth="sm">
					<Paper
						elevation={3}
						className="p-6 md:p-10 rounded-2xl bg-white shadow-xl flex flex-col items-center">
						<div className="text-center mb-8">
							<Typography
								variant="h4"
								component="h1"
								className="font-extrabold text-[#1F6F5F] tracking-tight mb-2">
								Daftar Akun Baru
							</Typography>
							<Typography variant="body2" className="text-gray-500">
								Lengkapi data di bawah ini untuk mulai bertransaksi kuota
							</Typography>
						</div>

						<Box
							component="form"
							onSubmit={handleSubmit}
							className="w-full space-y-5">
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<TextField
									label="Nama Lengkap"
									name="fullName"
									variant="outlined"
									fullWidth
									required
									value={formData.fullName}
									onChange={handleChange}
									sx={styles.focusInput}
								/>
								<TextField
									label="Nama Panggilan (nickname)"
									name="nickname"
									variant="outlined"
									fullWidth
									required
									value={formData.nickname}
									onChange={handleChange}
									sx={styles.focusInput}
								/>
							</div>

							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<TextField
									label="Alamat Email"
									name="email"
									type="email"
									variant="outlined"
									fullWidth
									required
									value={formData.email}
									onChange={handleChange}
									sx={styles.focusInput}
								/>
								<TextField
									label="Nomor Handphone"
									name="handphone"
									variant="outlined"
									fullWidth
									required
									value={formData.handphone}
									onChange={handleChange}
									sx={styles.focusInput}
								/>
							</div>

							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<TextField
									label="Kata Sandi"
									name="password"
									type="password"
									variant="outlined"
									fullWidth
									required
									value={formData.password}
									onChange={handleChange}
									sx={styles.focusInput}
								/>

								<TextField
									select
									label="Jenis Kelamin"
									name="gender"
									variant="outlined"
									fullWidth
									required
									value={formData.gender}
									onChange={handleChange}
									sx={styles.focusInput}>
									<MenuItem value="Pria">Pria</MenuItem>
									<MenuItem value="Perempuan">Perempuan</MenuItem>
								</TextField>
							</div>

							<TextField
								label="Alamat Lengkap"
								name="address"
								variant="outlined"
								fullWidth
								required
								multiline
								rows={3}
								value={formData.address}
								onChange={handleChange}
								sx={styles.focusInput}
							/>
							<div className="text-center mt-2">
								<Typography
									variant="body2"
									className="text-gray-500 font-medium">
									Sudah punya akun?{" "}
									<Link
										to="/login"
										className="text-[#2FA084] font-bold hover:text-[#1F6F5F] underline transition-colors duration-200">
										Masuk di sini
									</Link>
								</Typography>
							</div>
							<Button
								type="submit"
								variant="contained"
								fullWidth
								disabled={loading}
								className="bg-[#2FA084] hover:bg-[#1F6F5F] text-white font-bold py-3 px-4 rounded-xl normal-case text-base shadow-md transition-all duration-300"
								sx={{
									"&:hover": { backgroundColor: "#1F6F5F" },
								}}>
								{loading ? "Sedang Memproses..." : "Daftar Sekarang"}
							</Button>
						</Box>
					</Paper>
				</Container>
			</Box>
		</>
	);
};

const styles = {
	focusInput: {
		"& .MuiOutlinedInput-root": {
			"&.Mui-focused fieldset": { borderColor: "#2FA084" },
		},
		"& .MuiInputLabel-root.Mui-focused": { color: "#2FA084" },
	},
};
