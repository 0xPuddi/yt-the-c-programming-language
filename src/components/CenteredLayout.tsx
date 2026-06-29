import { ComponentChildren, Layout, LayoutProps } from "@motion-canvas/2d";

export function CenteredLayout(
	children: ComponentChildren,
	props?: LayoutProps,
) {
	return (
		<Layout
			width={"100%"}
			height={"100%"}
			layout
			alignItems={"center"}
			justifyContent={"center"}
			{...props}
		>
			{children}
		</Layout>
	);
}
