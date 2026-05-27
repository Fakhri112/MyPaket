import { Button, Chip, Paper, Typography } from "@mui/material";
import React from "react";

const UserPanel = ({ userData, handleOpenEdit }) => {
	return (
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
	);
};

export default UserPanel;
