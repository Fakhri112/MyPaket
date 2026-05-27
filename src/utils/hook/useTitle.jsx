import { useEffect } from "react";

export function useTitle(title) {
	useEffect(() => {
		const prevTitle = document.title;
		document.title = title;
		// Optional: Reset title when leaving the page
		return () => (document.title = prevTitle);
	}, [title]);
}
