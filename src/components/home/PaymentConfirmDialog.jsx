import {
	Button,
	DialogContent,
	DialogTitle,
	DialogActions,
} from "@mui/material";

export const PaymentConfirmDialog = ({
	handlePaySimulation,
	phoneNumber,
	providerDetected,
	selectedPackage = {
		id: "",
		package_name: "",
		quota: "",
		validity: "",
		price: 0,
		description: "",
	},
	setOpenDialog,
}) => {
	console.log(selectedPackage);
	return (
		<>
			<DialogTitle className="font-extrabold text-[#1F6F5F] text-xl border-b border-gray-100 pb-3">
				Konfirmasi Detail Pembelian
			</DialogTitle>
			<DialogContent className="pt-4 space-y-3 text-gray-700">
				<div className="flex justify-between border-b pb-2">
					<span className="font-medium text-gray-400">Nomor Tujuan:</span>{" "}
					<span className="font-bold">{phoneNumber}</span>
				</div>
				<div className="flex justify-between border-b pb-2">
					<span className="font-medium text-gray-400">Operator:</span>{" "}
					<span className="font-bold uppercase">{providerDetected}</span>
				</div>
				<div className="flex justify-between border-b pb-2">
					<span className="font-medium text-gray-400">Nama Paket:</span>{" "}
					<span className="font-bold">{selectedPackage?.package_name}</span>
				</div>
				<div className="flex justify-between pt-2 text-lg">
					<span className="font-bold text-gray-800">Total Tagihan:</span>{" "}
					<span className="font-extrabold text-[#2FA084]">
						Rp {selectedPackage?.price.toLocaleString("id-ID")}
					</span>
				</div>
			</DialogContent>
			<DialogActions className="p-4 border-t border-gray-100">
				<Button
					onClick={() => setOpenDialog(false)}
					className="text-gray-400 normal-case font-bold">
					Batal
				</Button>
				<Button
					onClick={handlePaySimulation}
					variant="contained"
					className="bg-[#2FA084] hover:bg-[#1F6F5F] text-white font-bold rounded-xl normal-case px-6">
					Lanjut ke Pembayaran
				</Button>
			</DialogActions>
		</>
	);
};
