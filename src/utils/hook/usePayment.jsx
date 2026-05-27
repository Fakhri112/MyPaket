import { useState } from "react";
import { getDate } from "../functions";
import { useNavigate } from "react-router-dom";

export function usePayment() {
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const navigate = useNavigate();
	const sendTransaction = async ({ packagePayload, providerDetected }) => {
		const response = await fetch("http://localhost:3000/transactions", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				packageId: packagePayload.id,
				userId: JSON.parse(localStorage.getItem("logged_user")).id,
				package_name: packagePayload.package_name,
				quota: packagePayload.quota,
				validity: packagePayload.validity,
				price: packagePayload.price,
				provider: providerDetected,
				date: getDate(),
			}),
		});
		alert("🥳 Pembayaran Sukses");
		return navigate("/profile?tab=history");
	};
	return { sendTransaction, loading, error };
}
