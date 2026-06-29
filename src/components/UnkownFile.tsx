import { Rect } from "@motion-canvas/2d";
import { PossibleColor } from "@motion-canvas/core";

import { DEFAULT_BACKGROUND_COLOR } from "@/layout/background";

export const DEFAULT_C_COLOR = "#ffffff";

// Non-Generator function: No animation, static element
export function UnknownFile({
	color = DEFAULT_C_COLOR,
	backgroundColor = DEFAULT_BACKGROUND_COLOR,
	sizeFactor = 1,
}: {
	color?: string;
	backgroundColor?: PossibleColor;
	sizeFactor?: number;
}) {
	return (
		<Rect
			fill={backgroundColor}
			width={"100%"}
			height={"100%"}
			layout
			direction={"column"}
			alignItems={"start"}
			justifyContent={"center"}
			gap={4}
		>
			<Rect
				fill={color}
				width={15 * sizeFactor}
				height={3 * sizeFactor}
			/>
			<Rect fill={color} width={8 * sizeFactor} height={3 * sizeFactor} />
			<Rect
				fill={color}
				width={13 * sizeFactor}
				height={3 * sizeFactor}
			/>
			<Rect
				fill={color}
				width={10 * sizeFactor}
				height={3 * sizeFactor}
			/>
		</Rect>
	);
}
