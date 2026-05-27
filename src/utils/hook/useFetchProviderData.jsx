import { useState } from "react";

export const useFetchProviderData = () => {
	const [currentProviderData, setCurrentProviderData] = useState([]);

	const getProviderData = async ({ providerDetected }) => {
		const getData = await fetch(
			`http://localhost:3000/packages?provider=${providerDetected}`,
		);
		const providerData = await getData.json();
		console.log(providerData);
		setCurrentProviderData(providerData[0].data);
	};

	return { currentProviderData, getProviderData };
};
