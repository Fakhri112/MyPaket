import { Grid, Paper, Typography, Button } from "@mui/material";
import React from "react";

const PackageGridCard = ({ pkg, providerDetected, handleBuyClick }) => {
	return (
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
						<span className="text-xs text-gray-400 block">Harga Paket</span>
						<Typography className="text-xl font-extrabold text-[#1F6F5F]">
							Rp {pkg.price.toLocaleString("id-ID")}
						</Typography>
					</div>
					<Button
						variant="contained"
						onClick={handleBuyClick}
						className="bg-[#2FA084] hover:bg-[#6FCF97] text-white font-bold px-4 py-2 rounded-xl normal-case">
						Beli Sekarang
					</Button>
				</div>
			</Paper>
		</Grid>
	);
};

export default PackageGridCard;
