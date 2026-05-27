import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function useFetchProfileData() {
	const navigate = useNavigate();
	const [userData, setUserData] = useState({
		fullName: "",
		nickname: "",
		email: "",
		handphone: "",
		gender: "",
		address: "",
		id: "",
	});
	const [transactionHistoryDatas, setTransactionHistoryDatas] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const loggedUserRaw = localStorage.getItem("logged_user");
		if (!loggedUserRaw) return navigate("/");

		const loggedUser = JSON.parse(loggedUserRaw);
		const userId = loggedUser.id;

		const loadProfileData = async () => {
			try {
				setLoading(true);
				const [historyResponse, userResponse] = await Promise.all([
					fetch(`http://localhost:3000/transactions?userId=${userId}`),
					fetch(`http://localhost:3000/users?id=${userId}`),
				]);

				if (!historyResponse.ok || !userResponse.ok) {
					throw new Error("Gagal mengambil data dari server");
				}

				const historyData = (await historyResponse.ok)
					? await historyResponse.json()
					: [];
				const userDataRes = (await userResponse.ok)
					? await userResponse.json()
					: [];

				setTransactionHistoryDatas(historyData);
				setUserData(userDataRes[0] || null);
			} catch (err) {
				console.error("Error di Custom Hook:", err);
				setError(err.message);
			} finally {
				setLoading(false);
			}
		};

		loadProfileData();
	}, [navigate]);

	return { userData, transactionHistoryDatas, loading, error, setUserData };
}
