import type { Order } from "@/dtos/Order.dto"

export type Sizes = "S" | "M" | "L"

export type LogoProperties = {
	size: Sizes
}

export type ColumnProperties = {
	orders: Array<Order>
	title: string
	onClick?: (order: Order) => void
}
