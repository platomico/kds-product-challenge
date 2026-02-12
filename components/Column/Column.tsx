"use client"

import s from "./Column.module.scss"
import type { ColumnProperties } from "@/types/components.types"

export default function Column(props: ColumnProperties) {
	return (
		<div className={s["pk-column"]}>
			<div className={s["pk-column__title"]}>
				<h3>{props.title}</h3>
			</div>
			{props.orders.map((order) => (
				<div
					onClick={() => props.onClick && props.onClick(order)}
					className={s["pk-card"]}
				>
					<div>
						<span>
							Orden: <b>{order.id}</b>
						</span>
					</div>
					<div>
						{order.items.map((item) => (
							<div></div>
						))}
					</div>
				</div>
			))}
		</div>
	)
}
