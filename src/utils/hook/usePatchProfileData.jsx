import { useState } from "react";
import { getDate } from "../functions";
import { useNavigate } from "react-router-dom";

export function usePatchProfileData() {
	const navigate = useNavigate();
	const patchData = async ({ userData, editFormData }) => {
		const response = await fetch(`http://localhost:3000/users/${userData.id}`, {
			method: "PATCH",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(editFormData),
		});
		window.location.replace("/profile");
		alert("🎉 Data berhasil diperbarui!");
		return navigate("/profile?tab=history");
	};
	return { patchData };
}
