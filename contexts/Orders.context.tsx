"use client"

import { Order } from "@/dtos/Order.dto"
import { OrderOrchestrator } from "@/orchestrators/OrderOrchestrator"
import type {
	OrdersContextProperties,
	OrdersProviderProperties,
} from "@/types/contexts.types"
import {
	createContext,
	useContext,
	useEffect,
	useState,
} from "react"

export const OrdersContext = createContext<OrdersContextProperties>(
	// @ts-ignore
	{},
)

export function OrdersProvider(props: OrdersProviderProperties) {
	const [orders, setOrders] = useState<Array<Order>>([])

	useEffect(() => {
		const orderOrchestrator = new OrderOrchestrator()
		const listener = orderOrchestrator.run()
		listener.on("order", (order) => {
			setOrders((prev) => [...prev, order])
		})
	}, [])

	const pickup = (order: Order) => {
		alert(
			"necesitamos eliminar del kanban a la orden recogida! Rapido! antes que nuestra gente de tienda se confunda!",
		)
	}

	const context = {
		orders,
		pickup,
	}

	return (
		<OrdersContext.Provider value={context}>
			{props.children}
		</OrdersContext.Provider>
	)
}

export const useOrders = () => useContext(OrdersContext)
