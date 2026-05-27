import { Box, Container, Grid, Typography } from "@mui/material";
import PackageGridCard from "./PackageGridCard";

const PackagesSection = ({
	currentProviderData,
	handleBuyClick,
	providerDetected,
}) => {
	return (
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
						Pilih paket terbaik yang sesuai dengan kebutuhan kuota internet Anda
						hari ini.
					</Typography>
				</div>

				<Grid container spacing={4} className="justify-center">
					{currentProviderData.map((pkg) => (
						<PackageGridCard
							key={pkg.id}
							providerDetected={providerDetected}
							pkg={pkg}
							handleBuyClick={() => handleBuyClick(pkg)}
						/>
					))}
				</Grid>
			</Container>
		</Box>
	);
};

export default PackagesSection;
