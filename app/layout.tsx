import type { Metadata } from "next"
import Providers from "./providers"
import type { RootLayoutProperties } from "@/types/application.types"
import "@/styles/globals.scss"

export const metadata: Metadata = {
	title: "Pink's KDS: Krazy Display Service",
}

export default function RootLayout({ children }: RootLayoutProperties) {
	return (
		<html lang="en">
			<body>
				<Providers>{children}</Providers>
			</body>
		</html>
	)
}
