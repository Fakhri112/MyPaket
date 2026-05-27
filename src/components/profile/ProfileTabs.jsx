import { Paper, Tabs, Tab } from "@mui/material";
import React from "react";

export const ProfileTabs = ({ handleTabChange, activeTab }) => {
	return (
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
	);
};
