import { Box, Container, Typography } from "@mui/material";
import React from "react";

export const FooterSection = () => {
	return (
		<Box className="bg-[#1F6F5F] text-white py-8 px-4 text-center mt-auto border-t border-emerald-900">
			<Container
				maxWidth="lg"
				className="flex flex-col sm:flex-row justify-between items-center gap-4">
				<Typography
					variant="body2"
					className="text-emerald-100 font-bold text-lg">
					MyPaket
				</Typography>
				<Typography variant="body2" className="text-emerald-200 text-sm">
					Built with MUI & Tailwind.
				</Typography>
			</Container>
		</Box>
	);
};
