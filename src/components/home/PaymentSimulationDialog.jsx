import {
	DialogActions,
	DialogContent,
	DialogTitle,
	Typography,
	Paper,
	Button,
} from "@mui/material";

export const PaymentSimulationDialog = ({
	setPaymentStep,
	handlePaymentSuccess,
}) => {
	return (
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
				<Typography variant="body2" className="text-gray-500 font-medium">
					Simulasi Sistem Integrasi Midtrans Payment Gateway (Snap Popup Window)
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
	);
};
