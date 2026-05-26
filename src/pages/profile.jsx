import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Paper from "@mui/material/Paper";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import ResponsiveAppBar from "../components/AppBar";

import telkomselLogo from "../assets/logo-img/telkomsel.png";
import axisLogo from "../assets/logo-img/axis.png";
import im3lLogo from "../assets/logo-img/im3.png";
import triLogo from "../assets/logo-img/tri.png";
import xlLogo from "../assets/logo-img/xl.png";

function ProfilePage() {
	const location = useLocation();
	const navigate = useNavigate();
	const [activeTab, setActiveTab] = useState(0);
	const [openEditDialog, setOpenEditDialog] = useState(false);
	const [userData, setUserData] = useState({
		fullName: "",
		nickname: "",
		email: "",
		handphone: "",
		gender: "",
		address: "",
		id: "",
	});
	const [editFormData, setEditFormData] = useState({});
	const [transactionHistoryDatas, setTransactionHistoryDatas] = useState([]);

	useEffect(() => {
		if (!localStorage.getItem("logged_user")) return navigate("/");
		fetchHistory();
		fetchUserData();
	}, []);

	const fetchHistory = async () => {
		const getData = await fetch(
			`http://localhost:3000/transactions?userId=${JSON.parse(localStorage.getItem("logged_user")).id}`,
		);
		const historyDatas = await getData.json();
		return setTransactionHistoryDatas(historyDatas);
	};

	const fetchUserData = async () => {
		const getData = await fetch(
			`http://localhost:3000/users?id=${JSON.parse(localStorage.getItem("logged_user")).id}`,
		);
		const userDataResponse = await getData.json();
		return setUserData(userDataResponse[0]);
	};

	useEffect(() => {
		const searchParams = new URLSearchParams(location.search);
		const tabParam = searchParams.get("tab");
		if (tabParam === "history") return setActiveTab(1);
		return setActiveTab(0);
	}, [location]);

	const handleTabChange = (event, newValue) => {
		setActiveTab(newValue);
	};

	const handleOpenEdit = () => {
		setEditFormData(userData);
		setOpenEditDialog(true);
	};

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setEditFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSaveEdit = async (e) => {
		console.log(2234234);

		const response = await fetch(`http://localhost:3000/users/${userData.id}`, {
			method: "PATCH",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(editFormData),
		});
		window.location.replace("/profile");
		alert("🎉 Data berhasil diperbarui!");
	};
	return (
		<>
			<ResponsiveAppBar />
			{localStorage.getItem("logged_user") && (
				<Box className="bg-[#EEEEEE] min-h-screen py-8 px-4">
					<Container maxWidth="md">
						<div className="flex flex-col items-center md:flex-row md:items-end gap-5 mb-8">
							<Avatar
								className="w-24 h-24 border-4 border-white shadow-md bg-[#2FA084]"
								src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
							/>
							<div className="text-center md:text-left space-y-1 pb-1">
								<Typography
									variant="h5"
									className="font-extrabold text-[#1F6F5F]">
									{userData.fullName}
								</Typography>
								<Typography
									variant="body2"
									className="text-gray-500 font-medium">
									{userData.nickname} • Anggota Premium
								</Typography>
							</div>
						</div>

						<Paper
							elevation={0}
							className="rounded-xl shadow-sm bg-white mb-6 overflow-hidden">
							<Tabs
								value={activeTab}
								onChange={handleTabChange}
								variant="fullWidth"
								sx={{
									"& .MuiTab-root.Mui-selected": {
										color: "#2FA084",
										fontWeight: "bold",
									},
								}}>
								<Tab
									label="Informasi Pengguna"
									className="normal-case text-base font-semibold py-4"
								/>
								<Tab
									label="Riwayat Transaksi"
									className="normal-case text-base font-semibold py-4"
								/>
							</Tabs>
						</Paper>

						{activeTab === 0 && (
							<Paper
								elevation={2}
								className="p-6 md:p-8 rounded-2xl bg-white shadow-md space-y-6">
								<div className="flex justify-between items-center border-b pb-3 border-gray-100">
									<Typography variant="h6" className="font-bold text-[#1F6F5F]">
										Biodata Akun
									</Typography>

									<Button
										variant="outlined"
										onClick={handleOpenEdit}
										className="border-[#2FA084] text-[#2FA084] hover:bg-[#2FA084]/5 rounded-xl font-bold px-4 py-1.5 normal-case text-sm">
										Edit Profil
									</Button>
								</div>

								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<div>
										<span className="text-xs font-bold text-gray-400 uppercase block mb-1">
											Nama Lengkap
										</span>
										<Typography className="text-gray-800 font-medium">
											{userData.fullName}
										</Typography>
									</div>
									<div>
										<span className="text-xs font-bold text-gray-400 uppercase block mb-1">
											Nama Panggilan
										</span>
										<Typography className="text-gray-800 font-medium">
											{userData.nickname}
										</Typography>
									</div>
									<div>
										<span className="text-xs font-bold text-gray-400 uppercase block mb-1">
											Alamat Email
										</span>
										<Typography className="text-gray-800 font-medium">
											{userData.email}
										</Typography>
									</div>
									<div>
										<span className="text-xs font-bold text-gray-400 uppercase block mb-1">
											No. Handphone
										</span>
										<Typography className="text-gray-800 font-medium">
											{userData.handphone}
										</Typography>
									</div>
									<div>
										<span className="text-xs font-bold text-gray-400 uppercase block mb-1">
											Jenis Kelamin
										</span>
										<Typography className="text-gray-800 font-medium">
											{userData.gender}
										</Typography>
									</div>
									<div>
										<span className="text-xs font-bold text-gray-400 uppercase block mb-1">
											Status Akun
										</span>
										<div className="pt-1">
											<Chip
												label="Terverifikasi"
												size="small"
												className="bg-[#2FA084] text-white font-bold px-2"
											/>
										</div>
									</div>
									<div className="md:col-span-2">
										<span className="text-xs font-bold text-gray-400 uppercase block mb-1">
											Alamat Sekarang
										</span>
										<Typography className="text-gray-800 font-medium text-base leading-relaxed">
											{userData.address}
										</Typography>
									</div>
								</div>
							</Paper>
						)}

						{activeTab === 1 && (
							<div className="space-y-4">
								{transactionHistoryDatas.map((item) => (
									<Paper
										key={item.id}
										elevation={1}
										className="p-5 rounded-2xl bg-white shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
										<div className="flex items-center gap-4">
											<div className="w-12 h-12 bg-[#EEEEEE] rounded-xl flex items-center justify-center font-bold text-xs uppercase text-gray-600 border border-gray-200">
												<img
													src={
														item.provider == "telkomsel"
															? telkomselLogo
															: item.provider == "im3"
																? im3lLogo
																: item.provider == "axis"
																	? axisLogo
																	: item.provider == "tri"
																		? triLogo
																		: item.provider == "xl"
																			? xlLogo
																			: null
													}
													alt=""
													className="w-8"
												/>
											</div>
											<div>
												<Typography className="font-bold text-gray-800 text-base">
													{item.package_name}
												</Typography>
												<div className="flex gap-2 items-center text-xs text-gray-400 mt-0.5">
													<span>{item.packageId}</span>
													<span>•</span>
													<span>{item.date}</span>
												</div>
											</div>
										</div>
										<div className="sm:text-right w-full sm:w-auto flex sm:flex-col justify-between sm:justify-center items-center sm:items-end border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
											<Typography className="font-extrabold text-[#1F6F5F] text-lg">
												Rp {item.price.toLocaleString("id-ID")}
											</Typography>
											<span className="text-xs font-bold text-[#2FA084] bg-[#6FCF97]/20 px-2.5 py-0.5 rounded-full mt-1">
												{item.status}
											</span>
										</div>
									</Paper>
								))}
							</div>
						)}
					</Container>

					<Dialog
						open={openEditDialog}
						onClose={() => setOpenEditDialog(false)}>
						<DialogTitle className="font-extrabold text-[#1F6F5F] text-xl border-b border-gray-100 pb-3">
							Perbarui Profil Anda
						</DialogTitle>

						<DialogContent className="pt-6 space-y-4">
							<TextField
								label="Nama Lengkap"
								name="fullName"
								fullWidth
								required
								value={editFormData.fullName}
								onChange={handleInputChange}
								sx={styles.focusInput}
							/>
							<TextField
								label="Alamat Email"
								name="email"
								type="email"
								fullWidth
								required
								value={editFormData.email}
								onChange={handleInputChange}
								sx={styles.focusInput}
							/>
							<TextField
								label="No. Handphone"
								name="handphone"
								fullWidth
								required
								value={editFormData.handphone}
								onChange={handleInputChange}
								sx={styles.focusInput}
							/>
							<TextField
								select
								label="Jenis Kelamin"
								name="gender"
								fullWidth
								required
								value={editFormData.gender}
								onChange={handleInputChange}
								sx={styles.focusInput}>
								<MenuItem value="Pria">Pria</MenuItem>
								<MenuItem value="Perempuan">Perempuan</MenuItem>
							</TextField>
							<TextField
								label="Alamat"
								name="address"
								fullWidth
								required
								multiline
								rows={3}
								value={editFormData.address}
								onChange={handleInputChange}
								sx={styles.focusInput}
							/>
						</DialogContent>

						<DialogActions className="p-4 border-t border-gray-100">
							<Button
								onClick={() => setOpenEditDialog(false)}
								className="text-gray-400 normal-case font-bold">
								Batal
							</Button>
							<Button
								onClick={handleSaveEdit}
								variant="contained"
								className="bg-[#2FA084] hover:bg-[#1F6F5F] text-white font-bold rounded-xl normal-case px-6">
								Simpan Perubahan
							</Button>
						</DialogActions>
					</Dialog>
				</Box>
			)}
		</>
	);
}

const styles = {
	focusInput: {
		"& .MuiOutlinedInput-root": {
			"&.Mui-focused fieldset": { borderColor: "#2FA084" },
		},
		"& .MuiInputLabel-root.Mui-focused": { color: "#2FA084" },
	},
};

export default ProfilePage;
