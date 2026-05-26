import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import ResponsiveAppBar from "../components/AppBar";
import { BenefitSection } from "../components/home/BenefitSection";
import { FooterSection } from "../components/home/FooterSection";

import telkomselLogo from "../assets/logo-img/telkomsel.png";
import axisLogo from "../assets/logo-img/axis.png";
import im3lLogo from "../assets/logo-img/im3.png";
import triLogo from "../assets/logo-img/tri.png";
import xlLogo from "../assets/logo-img/xl.png";
import { useNavigate } from "react-router-dom";
import { getDate, providerChecker } from "../utils/functions";

function Home() {
	const [phoneNumber, setPhoneNumber] = useState("");
	const [providerDetected, setProviderDetected] = useState("");
	const [showPackages, setShowPackages] = useState(false);
	const [selectedPackage, setSelectedPackage] = useState({
		id: "",
		package_name: "",
		quota: "",
		validity: "",
		price: 0,
		description: "",
	});
	const [openDialog, setOpenDialog] = useState(false);
	const [paymentStep, setPaymentStep] = useState("detail");
	const [currentProviderData, SetCurrentProviderData] = useState([]);
	const navigate = useNavigate();

	const handlePhoneChange = (e) => {
		const value = e.target.value.replace(/[^0-9]/g, "");
		setPhoneNumber(value);

		if (value.length >= 4) {
			const prefix = value.substring(0, 4);
			setProviderDetected(providerChecker(prefix));
		} else {
			setProviderDetected("");
		}
	};

	const handlePhoneSubmit = async (e) => {
		e.preventDefault();
		if (phoneNumber.length >= 8 && providerDetected) {
			const getData = await fetch(
				`http://localhost:3000/packages?provider=${providerDetected}`,
			);

			const providerData = await getData.json();
			SetCurrentProviderData(providerData[0].data);
			setShowPackages(true);
			setTimeout(() => {
				document
					.getElementById("pilihan-paket")
					?.scrollIntoView({ behavior: "smooth" });
			}, 100);
		}
	};

	const handleBuyClick = (pkg) => {
		setSelectedPackage(pkg);
		setPaymentStep("detail");
		setOpenDialog(true);
	};

	const handlePaySimulation = () => {
		if (!localStorage.getItem("logged_user")) return navigate("/login");
		setPaymentStep("midtrans");
	};

	const handlePaymentSuccess = async () => {
		const response = await fetch("http://localhost:3000/transactions", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				packageId: selectedPackage.id,
				userId: JSON.parse(localStorage.getItem("logged_user")).id,
				package_name: selectedPackage.package_name,
				quota: selectedPackage.quota,
				validity: selectedPackage.validity,
				price: selectedPackage.price,
				provider: providerDetected,
				date: getDate(),
			}),
		});
		alert("Pembayaran Sukses via Midtrans Sandbox!");
		return navigate("/profile?tab=history");
	};

	return (
		<div>
			<ResponsiveAppBar />
			<Box className="bg-[#EEEEEE] min-h-screen flex flex-col font-sans">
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

				{showPackages && currentProviderData && (
					<Box
						id="pilihan-paket"
						className="py-16 px-4 bg-white border-b border-gray-200">
						<Container maxWidth="lg">
							<div className="text-center mb-10">
								<Typography
									variant="h4"
									className="font-extrabold text-[#1F6F5F] mb-2 uppercase">
									Paket Data {providerDetected} Tersedia
								</Typography>
								<Typography variant="body2" className="text-gray-500">
									Pilih paket terbaik yang sesuai dengan kebutuhan kuota
									internet Anda hari ini.
								</Typography>
							</div>

							<Grid container spacing={4} className="justify-center">
								{currentProviderData.map((pkg) => (
									<Grid size={{ xs: 12, sm: 6, md: 4 }} key={pkg.id}>
										<Paper className="p-6 rounded-2xl border border-gray-100 hover:border-[#2FA084] shadow-sm hover:shadow-xl flex flex-col justify-between h-full transition-all duration-300 transform hover:-translate-y-1">
											<div>
												<div className="flex justify-between items-start mb-4">
													<Typography
														variant="h6"
														className="font-extrabold text-gray-800 leading-tight">
														{pkg.package_name}
													</Typography>
													<span className="bg-[#EEEEEE] text-[#1F6F5F] text-xs font-bold px-2 py-1 rounded uppercase">
														{providerDetected}
													</span>
												</div>
												<Typography
													variant="body2"
													className="text-gray-500 mb-4 min-h-[40px]">
													{pkg.description}
												</Typography>
												<div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
													Masa Aktif:{" "}
													<span className="text-[#2FA084] font-extrabold">
														{pkg.validity}
													</span>
												</div>
											</div>

											<div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
												<div>
													<span className="text-xs text-gray-400 block">
														Harga Paket
													</span>
													<Typography className="text-xl font-extrabold text-[#1F6F5F]">
														Rp {pkg.price.toLocaleString("id-ID")}
													</Typography>
												</div>
												<Button
													variant="contained"
													onClick={() => handleBuyClick(pkg)}
													className="bg-[#2FA084] hover:bg-[#6FCF97] text-white font-bold px-4 py-2 rounded-xl normal-case">
													Beli Sekarang
												</Button>
											</div>
										</Paper>
									</Grid>
								))}
							</Grid>
						</Container>
					</Box>
				)}

				<BenefitSection />

				<FooterSection />

				<Dialog
					open={openDialog}
					onClose={() => setOpenDialog(false)}
					PaperProps={{ className: "rounded-2xl max-w-md w-full p-2" }}>
					{paymentStep === "detail" ? (
						<>
							<DialogTitle className="font-extrabold text-[#1F6F5F] text-xl border-b border-gray-100 pb-3">
								Konfirmasi Detail Pembelian
							</DialogTitle>
							<DialogContent className="pt-4 space-y-3 text-gray-700">
								<div className="flex justify-between border-b pb-2">
									<span className="font-medium text-gray-400">
										Nomor Tujuan:
									</span>{" "}
									<span className="font-bold">{phoneNumber}</span>
								</div>
								<div className="flex justify-between border-b pb-2">
									<span className="font-medium text-gray-400">Operator:</span>{" "}
									<span className="font-bold uppercase">
										{providerDetected}
									</span>
								</div>
								<div className="flex justify-between border-b pb-2">
									<span className="font-medium text-gray-400">Nama Paket:</span>{" "}
									<span className="font-bold">
										{selectedPackage?.package_name}
									</span>
								</div>
								<div className="flex justify-between pt-2 text-lg">
									<span className="font-bold text-gray-800">
										Total Tagihan:
									</span>{" "}
									<span className="font-extrabold text-[#2FA084]">
										Rp {selectedPackage?.price.toLocaleString("id-ID")}
									</span>
								</div>
							</DialogContent>
							<DialogActions className="p-4 border-t border-gray-100">
								<Button
									onClick={() => setOpenDialog(false)}
									className="text-gray-400 normal-case font-bold">
									Batal
								</Button>
								<Button
									onClick={handlePaySimulation}
									variant="contained"
									className="bg-[#2FA084] hover:bg-[#1F6F5F] text-white font-bold rounded-xl normal-case px-6">
									Lanjut ke Pembayaran
								</Button>
							</DialogActions>
						</>
					) : (
						<>
							<DialogTitle className="font-bold text-blue-900 bg-slate-50 flex justify-between items-center px-6 py-4 border-b border-gray-200">
								<span className="text-sm tracking-wider uppercase font-extrabold">
									Midtrans <span className="text-sky-500">Sandbox</span>
								</span>
								<span className="text-xs bg-amber-100 text-amber-700 font-bold px-2 py-0.5 rounded">
									TEST MODE
								</span>
							</DialogTitle>
							<DialogContent className="pt-6 text-center space-y-4">
								<Typography
									variant="body2"
									className="text-gray-500 font-medium">
									Simulasi Sistem Integrasi Midtrans Payment Gateway (Snap Popup
									Window)
								</Typography>
								<Paper
									variant="outlined"
									className="p-4 rounded-xl bg-sky-50/50 border-sky-100 text-left">
									<div className="text-xs text-gray-400 uppercase font-bold">
										Metode Pembayaran Tersedia:
									</div>
									<div className="mt-2 space-y-2 text-sm font-semibold text-gray-700">
										<div className="p-2 border rounded-lg bg-white cursor-pointer hover:border-sky-400">
											Virtual Account (BCA, Mandiri, BNI)
										</div>
										<div className="p-2 border rounded-lg bg-white cursor-pointer hover:border-sky-400">
											E-Wallet (Gopay, ShopeePay, QRIS)
										</div>
									</div>
								</Paper>
							</DialogContent>
							<DialogActions className="p-4 bg-slate-50 border-t border-gray-100">
								<Button
									onClick={() => setPaymentStep("detail")}
									className="text-gray-400 normal-case">
									Kembali
								</Button>
								<Button
									onClick={handlePaymentSuccess}
									variant="contained"
									className="bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl normal-case px-6">
									Simulasi Bayar Sukses
								</Button>
							</DialogActions>
						</>
					)}
				</Dialog>
			</Box>
		</div>
	);
}

export default Home;
