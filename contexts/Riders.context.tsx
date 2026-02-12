"use client"

import { Rider } from "@/dtos/Rider.dto"
import { useOrders } from "@/contexts/Orders.context"
import {
	createContext,
	useContext,
	useEffect,
	useState,
} from "react"
import { getRandomInterval } from "@/helpers/utilities"
import type {
	RidersContextProperties,
	RidersProviderProperties,
} from "@/types/contexts.types"

export const RidersContext = createContext<RidersContextProperties>(
	// @ts-ignore
	{},
)

export function RidersProvider(props: RidersProviderProperties) {
	const [riders, setRiders] = useState<Array<Rider>>([])
	const [assignedOrders, setAssignedOrders] = useState<string[]>([])
	const { orders, pickup } = useOrders()

	useEffect(() => {
		const order = orders.find((order) => !assignedOrders.includes(order.id))
		if (order) {
			setAssignedOrders((prev) => [...prev, order.id])
			setTimeout(
				() => {
					setRiders((prev) => [
						...prev,
						{
							orderWanted: order.id,
							pickup: () => pickup(order),
						},
					])
				},
				getRandomInterval(4_000, 10_000),
			)
		}
	}, [orders])

	const context = { riders }
	return (
		<RidersContext.Provider value={context}>
			{props.children}
		</RidersContext.Provider>
	)
}

export const useRiders = () => useContext(RidersContext)
