import { useState } from "react";
import { Button } from "../components/Button";
import { Header } from "../components/Header";
import { OfflineNotice } from "../components/OfflineNotice";
import { Switch } from "../components/Switch";
import { Example } from "./Example";
import { agglabsLogo, PageBody } from "./blocks/header";
import { PreviewFrame } from "./blocks/PreviewFrame";

const here = "#offline-notice";

export function OfflineNoticeDemo() {
	const [online, setOnline] = useState(false);
	return (
		<div className="space-y-14">
			<Switch
				label="Internet connection"
				description="Turn it on and off to see both versions react."
				checked={online}
				onChange={(event) => setOnline(event.target.checked)}
			/>
			{(["card", "screen"] as const).map((layout) => (
				<Example
					key={layout}
					title={
						layout === "card"
							? "Card, the page still works"
							: "Screen, covers the whole page"
					}
				>
					<PreviewFrame label={`${layout} preview`} height={460}>
						<Header
							logo={agglabsLogo}
							logoHref={here}
							logoLabel="agglabs"
							cta={<Button size="sm">Get in touch</Button>}
						/>
						<PageBody />
						<OfflineNotice
							layout={layout}
							online={online}
							fullScreen={false}
						/>
					</PreviewFrame>
				</Example>
			))}
		</div>
	);
}
