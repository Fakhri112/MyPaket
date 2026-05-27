import logo from "../assets/logo-img/Logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
	AppBar,
	Box,
	Toolbar,
	IconButton,
	Typography,
	Menu,
	Container,
	Tooltip,
	MenuItem,
} from "@mui/material";

const settings = ["Profile", "Logout"];

function ResponsiveAppBar() {
	const [anchorElUser, setAnchorElUser] = useState(null);
	const navigate = useNavigate();

	const handleOpenUserMenu = (event) => {
		setAnchorElUser(event.currentTarget);
	};

	const handleCloseUserMenu = (menu) => {
		setAnchorElUser(false);
		if (menu == "Logout") {
			localStorage.removeItem("logged_user");
			return window.location.replace("/");
		}

		return navigate("/profile");
	};

	return (
		<AppBar
			elevation={3}
			position="sticky"
			sx={{ backgroundColor: "#EEEEEE", py: 1 }}>
			<Container maxWidth="xl">
				<Toolbar
					disableGutters
					sx={{
						display: "flex",
						justifyContent: "space-between",
					}}>
					<Link to="/">
						<img src={logo} className="w-40" alt="" />
					</Link>

					{localStorage.getItem("logged_user") ? (
						<Box sx={{ flexGrow: 0 }}>
							<Tooltip title="Anda">
								<IconButton
									onClick={handleOpenUserMenu}
									className="rounded-circle">
									<img
										className="w-10 rounded-full"
										src={`https://api.dicebear.com/9.x/bottts-neutral/svg?seed=${JSON.parse(localStorage.getItem("logged_user")).id}`}
										alt="avatar"
									/>
								</IconButton>
							</Tooltip>
							<Menu
								sx={{ mt: "45px" }}
								id="menu-appbar"
								anchorEl={anchorElUser}
								anchorOrigin={{
									vertical: "top",
									horizontal: "right",
								}}
								keepMounted
								transformOrigin={{
									vertical: "top",
									horizontal: "right",
								}}
								open={Boolean(anchorElUser)}
								onClose={() => setAnchorElUser(false)}>
								{settings.map((setting) => (
									<MenuItem
										key={setting}
										onClick={() => handleCloseUserMenu(setting)}>
										<Typography sx={{ textAlign: "center" }}>
											{setting}
										</Typography>
									</MenuItem>
								))}
							</Menu>
						</Box>
					) : (
						<Link to={"/login"}>
							<Typography className="text-2xl text-[#2FA084]">Login</Typography>
						</Link>
					)}
				</Toolbar>
			</Container>
		</AppBar>
	);
}
export default ResponsiveAppBar;
