import { Box, Container, Grid, Typography } from "@mui/material";
import React from "react";
import SpeedIcon from "@mui/icons-material/Speed";
import SecurityIcon from "@mui/icons-material/Security";
import PriceCheckIcon from "@mui/icons-material/PriceCheck";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
export const BenefitSection = () => {
	return (
		<>
			<Box className="py-20 px-4 bg-[#EEEEEE]">
				<Container maxWidth="lg">
					<div className="text-center mb-16">
						<Typography
							variant="h4"
							className="font-extrabold text-[#1F6F5F] mb-2">
							Mengapa Harus Memilih Kami?
						</Typography>
						<Typography
							variant="body1"
							className="text-gray-500 max-w-md mx-auto">
							Kami berkomitmen memberikan layanan pengisian kuota tercepat dan
							paling aman untuk Anda.
						</Typography>
					</div>

					<Grid container spacing={4}>
						<Grid size={{ xs: 12, sm: 6, md: 3 }}>
							<div className="bg-white p-6 rounded-2xl text-center shadow-sm space-y-3 h-full">
								<div className="w-12 h-12 bg-[#6FCF97]/20 rounded-full flex items-center justify-center mx-auto text-[#2FA084]">
									<SpeedIcon fontSize="large" />
								</div>
								<Typography variant="h6" className="font-bold text-gray-800">
									Proses Kilat
								</Typography>
								<Typography variant="body2" className="text-gray-500">
									Kuota otomatis langsung masuk dalam hitungan detik setelah
									pembayaran diverifikasi.
								</Typography>
							</div>
						</Grid>

						<Grid size={{ xs: 12, sm: 6, md: 3 }}>
							<div className="bg-white p-6 rounded-2xl text-center shadow-sm space-y-3 h-full">
								<div className="w-12 h-12 bg-[#6FCF97]/20 rounded-full flex items-center justify-center mx-auto text-[#2FA084]">
									<SecurityIcon fontSize="large" />
								</div>
								<Typography variant="h6" className="font-bold text-gray-800">
									Keamanan Terjamin
								</Typography>
								<Typography variant="body2" className="text-gray-500">
									Seluruh jalur transaksi aman menggunakan standar enkripsi
									terbaik tanpa celah.
								</Typography>
							</div>
						</Grid>

						<Grid size={{ xs: 12, sm: 6, md: 3 }}>
							<div className="bg-white p-6 rounded-2xl text-center shadow-sm space-y-3 h-full">
								<div className="w-12 h-12 bg-[#6FCF97]/20 rounded-full flex items-center justify-center mx-auto text-[#2FA084]">
									<PriceCheckIcon fontSize="large" />
								</div>
								<Typography variant="h6" className="font-bold text-gray-800">
									Harga Termurah
								</Typography>
								<Typography variant="body2" className="text-gray-500">
									Kami menawarkan harga tangan pertama langsung dari distributor
									utama operator.
								</Typography>
							</div>
						</Grid>

						<Grid size={{ xs: 12, sm: 6, md: 3 }}>
							<div className="bg-white p-6 rounded-2xl text-center shadow-sm space-y-3 h-full">
								<div className="w-12 h-12 bg-[#6FCF97]/20 rounded-full flex items-center justify-center mx-auto text-[#2FA084]">
									<SupportAgentIcon fontSize="large" />
								</div>
								<Typography variant="h6" className="font-bold text-gray-800">
									CS 24/7 Siap Bantu
								</Typography>
								<Typography variant="body2" className="text-gray-500">
									Tim bantuan teknis kami selalu siaga kapan saja Anda menemui
									kendala pengisian.
								</Typography>
							</div>
						</Grid>
					</Grid>
				</Container>
			</Box>
		</>
	);
};
