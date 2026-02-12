"use client"

import { OrdersProvider } from "@/contexts/Orders.context"
import { RidersProvider } from "@/contexts/Riders.context"
import type { ProvidersProperties } from "@/types/application.types"

export default function Providers({ children }: ProvidersProperties) {
	return (
		<OrdersProvider>
			<RidersProvider>{children}</RidersProvider>
		</OrdersProvider>
	)
}
