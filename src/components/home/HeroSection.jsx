import {
	Box,
	Container,
	Typography,
	InputAdornment,
	Button,
	TextField,
	Paper,
} from "@mui/material";
import telkomselLogo from "../../assets/logo-img/telkomsel.png";
import axisLogo from "../../assets/logo-img/axis.png";
import im3lLogo from "../../assets/logo-img/im3.png";
import triLogo from "../../assets/logo-img/tri.png";
import xlLogo from "../../assets/logo-img/xl.png";

export const HeroSection = ({
	phoneNumber,
	handlePhoneChange,
	handlePhoneSubmit,
	providerDetected,
}) => {
	return (
		<>
			<Box
				className="text-white py-20 px-4 text-center relative flex items-center justify-center min-h-[70vh]"
				sx={{
					background: "linear-gradient(135deg, #1F6F5F 0%, #2FA084 100%)",
				}}>
				<Container maxWidth="md" className="space-y-6 z-10">
					<Typography
						variant="h2"
						component="h1"
						className="text-4xl md:text-6xl font-extrabold tracking-tight">
						Isi Ulang Paket Data <br />
						<span className="text-[#6FCF97]">Instan, Murah & Terpercaya</span>
					</Typography>

					<Typography
						variant="body1"
						className="text-emerald-100 text-lg max-w-xl mx-auto">
						Aplikasi agen kuota resmi terbaik. Masukkan nomor HP Anda di bawah
						ini, biar sistem pintar kami yang mendeteksi operatornya secara
						otomatis!
					</Typography>

					<Paper
						component="form"
						onSubmit={handlePhoneSubmit}
						className="p-3 rounded-2xl max-w-md mx-auto shadow-2xl flex flex-col sm:flex-row items-start bg-white">
						<TextField
							variant="outlined"
							placeholder="Contoh: 081234567890"
							fullWidth
							value={phoneNumber}
							onChange={handlePhoneChange}
							slotProps={{
								input: {
									endAdornment: (
										<InputAdornment
											position="end"
											className=" py-5 w-16 h-10 rounded-lg border-2 flex justify-center">
											<img
												src={
													providerDetected == "telkomsel"
														? telkomselLogo
														: providerDetected == "im3"
															? im3lLogo
															: providerDetected == "axis"
																? axisLogo
																: providerDetected == "tri"
																	? triLogo
																	: providerDetected == "xl"
																		? xlLogo
																		: null
												}
												alt=""
												className="w-6"
											/>
										</InputAdornment>
									),
									maxLength: 13,
									inputMode: "numeric",
								},
							}}
							required
							error={phoneNumber.length > 0 && phoneNumber.length < 8}
							helperText={
								phoneNumber.length > 0 && phoneNumber.length < 8
									? "Minimal 8 digit angka"
									: ""
							}
							sx={{
								"& .MuiOutlinedInput-root fieldset": { border: "none" },
							}}
						/>
						<Button
							type="submit"
							variant="contained"
							disabled={phoneNumber.length < 8 || !providerDetected}
							className="bg-[#2FA084] hover:bg-[#1F6F5F] disabled:bg-gray-300 text-white font-bold py-3 px-6 my-[3px] rounded-xl normal-case whitespace-nowrap w-full sm:w-auto transition-all duration-300">
							Cek Paket Data
						</Button>
					</Paper>
				</Container>
			</Box>
		</>
	);
};
