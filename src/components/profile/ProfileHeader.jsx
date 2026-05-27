import { Avatar, Typography } from "@mui/material";
import React from "react";

export const ProfileHeader = ({ userData }) => {
	return (
		<div className="flex flex-col items-center md:flex-row md:items-end gap-5 mb-8">
			<Avatar
				className="w-24 h-24 border-4 border-white shadow-md bg-[#2FA084]"
				src={`https://api.dicebear.com/9.x/bottts-neutral/svg?seed=${JSON.parse(localStorage.getItem("logged_user")).id}`}
			/>
			<div className="text-center md:text-left space-y-1 pb-1">
				<Typography variant="h5" className="font-extrabold text-[#1F6F5F]">
					{userData.fullName}
				</Typography>
				<Typography variant="body2" className="text-gray-500 font-medium">
					{userData.nickname} • Anggota Premium
				</Typography>
			</div>
		</div>
	);
};
