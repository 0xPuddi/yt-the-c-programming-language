import { ComponentChildren, Rect } from "@motion-canvas/2d";
import { PALE_BLACK } from "@/utils/const";

export const DEFAULT_BACKGROUND_COLOR = PALE_BLACK;

export function BackgroundWrapper({
	children,
	color = DEFAULT_BACKGROUND_COLOR,
}: {
	children: ComponentChildren;
	color?: string;
}) {
	return (
		<Rect width={"100%"} height={"100%"} fill={color}>
			{children}
		</Rect>
	);
}
