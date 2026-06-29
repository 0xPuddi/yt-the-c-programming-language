import { Rect, Circle } from "@motion-canvas/2d";
import { PossibleColor } from "@motion-canvas/core";

import { DEFAULT_BACKGROUND_COLOR } from "@/layout/background";

export const DEFAULT_C_COLOR = "#ffffff";

// Non-Generator function: No animation, static element
export function C({
	color = DEFAULT_C_COLOR,
	backgroundColor = DEFAULT_BACKGROUND_COLOR,
	sizeFactor = 1,
}: {
	color?: string;
	backgroundColor?: PossibleColor;
	sizeFactor?: number;
}) {
	const scale = {
		x: 0.9,
		y: 1.1,
	};

	return (
		<Circle
			// Do not scale
			scale={scale}
			size={400 * sizeFactor}
			fill={color}
			layout
			// similar to relative parent + absolute children
			alignItems={"center"}
			justifyContent={"center"}
		>
			<Circle
				// Do not scale
				scale={scale}
				position={{
					x: 10 * sizeFactor,
					y: 0,
				}}
				size={200 * sizeFactor}
				fill={backgroundColor}
				// similar to relative parent + absolute children
				layout={false}
			/>
			<Rect
				position={{
					x: 125 * sizeFactor,
					y: 0,
				}}
				width={150 * sizeFactor}
				height={100 * sizeFactor}
				fill={backgroundColor}
				// similar to relative parent + absolute children
				layout={false}
			/>
		</Circle>
	);
}
