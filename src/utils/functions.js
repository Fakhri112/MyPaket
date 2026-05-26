export const providerChecker = (prefix) => {
	if (
		["0811", "0812", "0813", "0821", "0822", "0852", "0853", "0823"].includes(
			prefix,
		)
	) {
		return "telkomsel";
	} else if (
		["0817", "0818", "0819", "0859", "0877", "0878"].includes(prefix)
	) {
		return "xl";
	} else if (["0831", "0832", "0833", "0838"].includes(prefix)) {
		return "axis";
	} else if (["0895", "0896", "0897", "0898", "0899"].includes(prefix)) {
		return "tri";
	} else if (
		["0814", "0815", "0816", "0855", "0856", "0857", "0858"].includes(prefix)
	) {
		return "im3";
	} else {
		return "";
	}
};

export const getDate = () => {
	const now = new Date();

	const date = now.getDate();
	const month = now.getMonth() + 1;
	const year = now.getFullYear();

	const hour = now.getHours();
	const minute = now.getMinutes();

	return `${date}-${month}-${year} ${hour}:${minute}`;
};
