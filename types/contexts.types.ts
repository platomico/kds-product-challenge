import type { Order } from "@/dtos/Order.dto"
import type { Rider } from "@/dtos/Rider.dto"
import type { ReactNode } from "react"

export type OrdersContextProperties = {
	orders: Array<Order>
	pickup: (order: Order) => void
}

export type OrdersProviderProperties = {
	children: ReactNode
}

export type RidersContextProperties = {
	riders: Array<Rider>
}

export type RidersProviderProperties = {
	children: ReactNode
}
