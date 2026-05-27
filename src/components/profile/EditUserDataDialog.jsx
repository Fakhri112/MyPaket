import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	TextField,
	MenuItem,
} from "@mui/material";
import React from "react";

const EditUserDataDialog = ({
	openEditDialog,
	setOpenEditDialog,
	editFormData,
	handleInputChange,
	handleSaveEdit,
}) => {
	return (
		<>
			<Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)}>
				<DialogTitle className="font-extrabold text-[#1F6F5F] text-xl border-b border-gray-100 pb-3">
					Perbarui Profil Anda
				</DialogTitle>

				<DialogContent className="pt-6 space-y-4">
					<TextField
						label="Nama Lengkap"
						name="fullName"
						fullWidth
						required
						value={editFormData.fullName}
						onChange={handleInputChange}
						sx={styles.focusInput}
					/>
					<TextField
						label="Nama Panggilan"
						name="nickname"
						fullWidth
						required
						value={editFormData.nickname}
						onChange={handleInputChange}
						sx={styles.focusInput}
					/>
					<TextField
						label="Alamat Email"
						name="email"
						type="email"
						fullWidth
						required
						value={editFormData.email}
						onChange={handleInputChange}
						sx={styles.focusInput}
					/>
					<TextField
						label="No. Handphone"
						name="handphone"
						fullWidth
						required
						value={editFormData.handphone}
						onChange={handleInputChange}
						sx={styles.focusInput}
					/>
					<TextField
						select
						label="Jenis Kelamin"
						name="gender"
						fullWidth
						required
						value={editFormData.gender}
						onChange={handleInputChange}
						sx={styles.focusInput}>
						<MenuItem value="Pria">Pria</MenuItem>
						<MenuItem value="Perempuan">Perempuan</MenuItem>
					</TextField>
					<TextField
						label="Alamat"
						name="address"
						fullWidth
						required
						multiline
						rows={3}
						value={editFormData.address}
						onChange={handleInputChange}
						sx={styles.focusInput}
					/>
				</DialogContent>

				<DialogActions className="p-4 border-t border-gray-100">
					<Button
						onClick={() => setOpenEditDialog(false)}
						className="text-gray-400 normal-case font-bold">
						Batal
					</Button>
					<Button
						onClick={handleSaveEdit}
						variant="contained"
						className="bg-[#2FA084] hover:bg-[#1F6F5F] text-white font-bold rounded-xl normal-case px-6">
						Simpan Perubahan
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
};

const styles = {
	focusInput: {
		"& .MuiOutlinedInput-root": {
			"&.Mui-focused fieldset": { borderColor: "#2FA084" },
		},
		"& .MuiInputLabel-root.Mui-focused": { color: "#2FA084" },
	},
};

export default EditUserDataDialog;
