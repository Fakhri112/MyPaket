import React, { useState } from "react";
import { Box, Dialog } from "@mui/material";
import { BenefitSection } from "../components/home/BenefitSection";
import { FooterSection } from "../components/home/FooterSection";
import { useNavigate } from "react-router-dom";
import { useTitle } from "../utils/hook/useTitle";
import { HeroSection } from "../components/home/HeroSection";
import PackagesSection from "../components/home/PackagesSection";
import { PaymentConfirmDialog } from "../components/home/PaymentConfirmDialog";
import { PaymentSimulationDialog } from "../components/home/PaymentSimulationDialog";
import ResponsiveAppBar from "../components/AppBar";
import { usePayment } from "../utils/hook/usePayment";
import { useFetchProviderData } from "../utils/hook/useFetchProviderData";
import { providerChecker } from "../utils/functions";

function Home() {
	const [phoneNumber, setPhoneNumber] = useState("");
	const [providerDetected, setProviderDetected] = useState("");
	const [submittedProvider, setSubmittedProvider] = useState("");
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
	const { currentProviderData, getProviderData } = useFetchProviderData();
	useTitle("MyPaket");
	const { sendTransaction } = usePayment();
	const navigate = useNavigate();

	const handlePhoneChange = (e) => {
		const value = e.target.value.replace(/[^0-9]/g, "");
		if (e.target.value.length > 13) return;
		setPhoneNumber(value);
		if (value.length >= 4) {
			const prefix = value.substring(0, 4);
			return setProviderDetected(providerChecker(prefix));
		}
		return setProviderDetected("");
	};

	const handlePhoneSubmit = async (e) => {
		e.preventDefault();
		if (phoneNumber.length >= 8 && providerDetected) {
			getProviderData({ providerDetected });
			setShowPackages(true);
			setSubmittedProvider(providerDetected);
			return setTimeout(() => {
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
	return (
		<div>
			<ResponsiveAppBar />
			<Box className="bg-[#EEEEEE] min-h-screen flex flex-col font-sans">
				<HeroSection
					phoneNumber={phoneNumber}
					handlePhoneChange={handlePhoneChange}
					providerDetected={providerDetected}
					handlePhoneSubmit={handlePhoneSubmit}
				/>

				{showPackages && currentProviderData && (
					<PackagesSection
						currentProviderData={currentProviderData}
						providerDetected={submittedProvider}
						handleBuyClick={(e) => handleBuyClick(e)}
					/>
				)}
				<BenefitSection />
				<FooterSection />

				<Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
					{paymentStep === "detail" ? (
						<PaymentConfirmDialog
							selectedPackage={selectedPackage}
							handlePaySimulation={handlePaySimulation}
							phoneNumber={phoneNumber}
							providerDetected={providerDetected}
							setOpenDialog={() => setOpenDialog(false)}
						/>
					) : (
						<PaymentSimulationDialog
							handlePaymentSuccess={() =>
								sendTransaction({
									packagePayload: selectedPackage,
									providerDetected,
								})
							}
							setPaymentStep={(e) => setPaymentStep("detail")}
						/>
					)}
				</Dialog>
			</Box>
		</div>
	);
}

export default Home;
