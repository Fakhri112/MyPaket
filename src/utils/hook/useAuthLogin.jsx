export const useAuthLogin = () => {
	const authAccount = async ({ email, password }) => {
		const checkResponse = await fetch(
			`http://localhost:3000/users?email=${email}`,
		);

		const existingUsers = await checkResponse.json();

		if (existingUsers.length <= 0 || existingUsers[0].password == password)
			return alert("Email atau Password salah 😐");
		const dataToSubmit = {
			email,
			password,
			id: existingUsers[0].id,
		};
		localStorage.setItem("logged_user", JSON.stringify(dataToSubmit));
		window.location.replace("/");
	};

	return { authAccount };
};
