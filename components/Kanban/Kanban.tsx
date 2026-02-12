"use client"

import s from "./Kanban.module.scss"
import Column from "@/components/Column/Column"
import { useOrders } from "@/contexts/Orders.context"

export default function Kanban() {
	const { orders } = useOrders()

	return (
		<section className={s["pk-kanban"]}>
			<Column
				title="Pendiente"
				orders={orders.filter((i) => i.state === "PENDING")}
				onClick={() =>
					alert(
						"Ajusta el flujo para que las órdenes lleguen a Listo y se marquen como Entregado.",
					)
				}
			/>
			<Column title="En preparación" orders={[]} />
			<Column title="Listo" orders={[]} />
		</section>
	)
}
