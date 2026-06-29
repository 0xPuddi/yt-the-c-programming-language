import { Circle, Layout, Txt, Rect } from "@motion-canvas/2d";

// Non-Generator function: No animation, static element
export function SetupBulletList({
	CARD = undefined,
	ORBITER_SCALE_FACTOR = undefined,
	CIRCLE_SIZE = undefined,
	listTxts = undefined,
}: {
	CARD?: {
		x: number;
		y: number;
	};
	ORBITER_SCALE_FACTOR?: number;
	CIRCLE_SIZE?: number;
	listTxts?: string[];
}) {
	if (!CARD || !ORBITER_SCALE_FACTOR || !CIRCLE_SIZE || !listTxts) {
		return <></>;
	}

	return (
		<Rect
			x={(CIRCLE_SIZE * ORBITER_SCALE_FACTOR) / 2 + CARD.x / 2 + 50}
			width={CARD.x + 5}
			height={CARD.y + 5}
			fill={"ffffff"}
			layout
			alignItems={"center"}
			justifyContent={"center"}
			direction={"column"}
		>
			<Rect
				x={(CIRCLE_SIZE * ORBITER_SCALE_FACTOR) / 2 + CARD.x / 2 + 50}
				width={CARD.x}
				height={CARD.y}
				fill={"#101010"}
				layout
				alignItems={"start"}
				justifyContent={"space-evenly"}
				direction={"column"}
				paddingLeft={50}
			>
				{listTxts.map((t) => (
					<Layout
						layout
						alignItems={"center"}
						justifyContent={"start"}
						gap={10}
					>
						<Circle fill={`#ffffff`} size={10}></Circle>
						<Txt fill={`#ffffff`} fontWeight={300}>
							{t}
						</Txt>
					</Layout>
				))}
			</Rect>
		</Rect>
	);
}
