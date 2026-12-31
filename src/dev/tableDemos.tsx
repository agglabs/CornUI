import { useRef, useState } from "react";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { Input } from "../components/Input";
import { Select } from "../components/Select";
import { Switch } from "../components/Switch";
import {
	Table,
	useServerTable,
	type ServerTableRequest,
	type ServerTableResult,
} from "../components/Table";
import { toast } from "../components/Toast";

interface Order {
	id: string;
	customer: string;
	status: string;
	total: number;
}

interface OrderFilters {
	search: string;
	status: string;
}

const customers = [
	"Anna Kowalska",
	"Tom Becker",
	"Maria Silva",
	"Jan Nowak",
	"Lena Fischer",
	"Omar Haddad",
	"Julia Rossi",
	"Erik Larsen",
];
const statuses = ["New", "Paid", "Shipped", "Refunded"];

const wait = (ms: number, signal?: AbortSignal) =>
	new Promise<void>((resolve, reject) => {
		const timer = setTimeout(resolve, ms);
		signal?.addEventListener("abort", () => {
			clearTimeout(timer);
			reject(signal.reason);
		});
	});

/** Udawany serwer: sortuje, filtruje i oddaje tylko jedną stronę. */
function createServer() {
	let orders: Order[] = Array.from({ length: 248 }, (_, index) => ({
		id: String(1248 - index),
		customer: customers[(index * 5 + (index >> 3)) % customers.length],
		status: statuses[(index * 7 + (index >> 2)) % statuses.length],
		total: 20 + ((index * 137) % 480),
	}));
	return {
		async list({
			page,
			pageSize,
			sort,
			filters,
			signal,
		}: ServerTableRequest<OrderFilters>): Promise<
			ServerTableResult<Order>
		> {
			await wait(700, signal);
			const search = filters.search.trim().toLowerCase();
			const found = orders.filter(
				(order) =>
					(!filters.status || order.status === filters.status) &&
					`#${order.id} ${order.customer}`
						.toLowerCase()
						.includes(search),
			);
			if (sort) {
				const key = sort.key as keyof Order;
				const sign = sort.direction === "asc" ? 1 : -1;
				found.sort((a, b) =>
					a[key] === b[key] ? 0 : a[key] > b[key] ? sign : -sign,
				);
			}
			return {
				rows: found.slice((page - 1) * pageSize, page * pageSize),
				total: found.length,
			};
		},
		async remove(ids: string[]) {
			await wait(900);
			orders = orders.filter((order) => !ids.includes(order.id));
		},
	};
}

const orderCount = (count: number) =>
	`${count} ${count === 1 ? "order" : "orders"}`;

export function ServerTableDemo() {
	const [server] = useState(createServer);
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("all");
	const [offline, setOffline] = useState(false);
	const offlineRef = useRef(offline);
	offlineRef.current = offline;
	const [selected, setSelected] = useState<string[]>([]);
	const [confirming, setConfirming] = useState(false);

	const checkConnection = () => {
		if (offlineRef.current) throw new Error("Offline");
	};
	const { tableProps, reload } = useServerTable({
		load: async (request: ServerTableRequest<OrderFilters>) => {
			const result = await server.list(request);
			checkConnection();
			return result;
		},
		filters: { search, status: status === "all" ? "" : status },
		pageSize: 8,
		defaultSort: { key: "id", direction: "desc" },
	});

	return (
		<div>
			<div className="mb-4 flex flex-wrap items-center gap-3">
				<Input
					type="search"
					aria-label="Search orders"
					placeholder="Search orders"
					className="max-w-xs"
					value={search}
					onChange={(event) => setSearch(event.target.value)}
				/>
				<Select
					aria-label="Status"
					value={status}
					onValueChange={setStatus}
					options={[
						{ value: "all", label: "All statuses" },
						...statuses.map((value) => ({ value, label: value })),
					]}
				/>
				<Switch
					label="Break the connection"
					className="sm:ml-auto"
					checked={offline}
					onChange={(event) => setOffline(event.target.checked)}
				/>
			</div>
			<Table
				{...tableProps}
				aria-label="Orders"
				getRowId={(order) => order.id}
				getRowLabel={(order) => `order ${order.id}`}
				selectedIds={selected}
				onSelectionChange={setSelected}
				selectionActions={
					<Button
						size="sm"
						variant="destructive"
						onClick={() => setConfirming(true)}
					>
						Delete
					</Button>
				}
				emptyMessage="No orders match these filters."
				columns={[
					{
						key: "id",
						header: "Order",
						sortable: true,
						cell: (order) => `#${order.id}`,
					},
					{ key: "customer", header: "Customer", sortable: true },
					{
						key: "status",
						header: "Status",
						cell: (order) => (
							<Badge variant="secondary">{order.status}</Badge>
						),
					},
					{
						key: "total",
						header: "Total",
						align: "right",
						sortable: true,
						cell: (order) => `$${order.total}`,
					},
				]}
			/>
			<ConfirmDialog
				open={confirming}
				onOpenChange={setConfirming}
				sketch="trash"
				title={`Delete ${orderCount(selected.length)}?`}
				description="They disappear from the list for everyone. You cannot undo this."
				confirmLabel="Delete"
				destructive
				errorMessage="The orders were not deleted. Check your connection and try again."
				onConfirm={async () => {
					await wait(300);
					checkConnection();
					await server.remove(selected);
					toast(`Deleted ${orderCount(selected.length)}`);
					setSelected([]);
					reload();
				}}
			/>
		</div>
	);
}

export function ConfirmDialogDemo() {
	const [open, setOpen] = useState<"publish" | "delete" | "fail">();
	const onOpenChange = () => setOpen(undefined);
	return (
		<div className="flex flex-wrap gap-3">
			<Button onClick={() => setOpen("publish")}>Publish</Button>
			<Button variant="destructive" onClick={() => setOpen("delete")}>
				Delete product
			</Button>
			<Button variant="secondary" onClick={() => setOpen("fail")}>
				Action that fails
			</Button>
			<ConfirmDialog
				open={open === "publish"}
				onOpenChange={onOpenChange}
				sketch="box"
				title="Publish the product?"
				description="Customers will see it in the store right away."
				confirmLabel="Publish"
				onConfirm={() => toast("Published")}
			/>
			<ConfirmDialog
				open={open === "delete"}
				onOpenChange={onOpenChange}
				sketch="trash"
				title="Delete this product?"
				description="Its photos and reviews go with it. You cannot undo this."
				confirmLabel="Delete"
				destructive
				onConfirm={async () => {
					await wait(1200);
					toast("Product deleted");
				}}
			/>
			<ConfirmDialog
				open={open === "fail"}
				onOpenChange={onOpenChange}
				title="Send the invoice again?"
				description="In this demo sending always fails."
				confirmLabel="Send"
				errorMessage="The invoice was not sent. Try again in a moment."
				onConfirm={async () => {
					await wait(800);
					throw new Error("Demo");
				}}
			/>
		</div>
	);
}
