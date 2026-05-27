import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ResponsiveAppBar from "../components/AppBar";
import { ProfileHeader } from "../components/profile/ProfileHeader";
import { useTitle } from "../utils/hook/useTitle";
import { ProfileTabs } from "../components/profile/ProfileTabs";
import TransactionPanel from "../components/profile/TransactionPanel";
import UserPanel from "../components/profile/UserPanel";
import EditUserDataDialog from "../components/profile/EditUserDataDialog";
import { useFetchProfileData } from "../utils/hook/useFetchProfileData";
import { Box, Container } from "@mui/material";
import { usePatchProfileData } from "../utils/hook/usePatchProfileData";

function ProfilePage() {
	const location = useLocation();
	const [activeTab, setActiveTab] = useState(0);
	const [openEditDialog, setOpenEditDialog] = useState(false);
	const [editFormData, setEditFormData] = useState({});
	const { userData, transactionHistoryDatas } = useFetchProfileData();
	useTitle("Profil - MyPaket");
	const { patchData } = usePatchProfileData();

	useEffect(() => {
		const searchParams = new URLSearchParams(location.search);
		const tabParam = searchParams.get("tab");
		if (tabParam === "history") return setActiveTab(1);
		return setActiveTab(0);
	}, [location]);

	const handleTabChange = (event, newValue) => {
		setActiveTab(newValue);
	};

	const handleOpenEdit = () => {
		setEditFormData(userData);
		setOpenEditDialog(true);
	};

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setEditFormData((prev) => ({ ...prev, [name]: value }));
	};
	return (
		<>
			<ResponsiveAppBar />
			{localStorage.getItem("logged_user") && (
				<Box className="bg-[#EEEEEE] min-h-screen py-8 px-4">
					<Container maxWidth="md">
						<ProfileHeader userData={userData} />
						<ProfileTabs
							activeTab={activeTab}
							handleTabChange={handleTabChange}
						/>

						{activeTab === 0 && (
							<UserPanel userData={userData} handleOpenEdit={handleOpenEdit} />
						)}
						{activeTab === 1 && (
							<TransactionPanel
								transactionHistoryDatas={transactionHistoryDatas}
							/>
						)}
					</Container>
					<EditUserDataDialog
						editFormData={editFormData}
						openEditDialog={openEditDialog}
						setOpenEditDialog={() => setOpenEditDialog(false)}
						handleInputChange={handleInputChange}
						handleSaveEdit={() => patchData({ userData, editFormData })}
					/>
				</Box>
			)}
		</>
	);
}

export default ProfilePage;
