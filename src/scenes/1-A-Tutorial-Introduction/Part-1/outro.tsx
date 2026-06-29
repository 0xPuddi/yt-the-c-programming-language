import { Layout, Rect, Txt, makeScene2D } from "@motion-canvas/2d";
import {
	Direction,
	createRefArray,
	easeInOutCubic,
	sequence,
	slideTransition,
	waitUntil,
} from "@motion-canvas/core";

import { BackgroundWrapper } from "@/layout/background";

export default makeScene2D(function* (view) {
	// to animate we need a reference to the object
	const refBasicDevelopmentFlow = createRefArray<Txt>();
	const refBasicTypesAndRepresentations = createRefArray<Txt>();
	const refBasicControlFlow = createRefArray<Txt>();

	const FONT_SIZE_THEME = 30

	// add element to the scene
	view.add(
		<BackgroundWrapper>
			<Layout
				layout
				direction={"column"}
				width="100%"
				height="100%"
				alignItems={"center"}
				justifyContent={"center"}
				gap={130}
				padding={20}
			>
				<Rect
					layout
					width="90%"
					justifyContent="center"
					alignItems="center"
				>
					<Layout
						width={"80%"}
						layout
						direction={"column"}
						gap={40}
						alignItems={"start"}
						justifyContent={"center"}
					>
						<Txt fill={"white"} fontWeight={900}>
							General C development
						</Txt>

						<Layout
							layout
							width={"100%"}
							gap={60}
							direction={"row"}
							alignItems={"center"}
							justifyContent={"start"}
						>
							<Txt
								fill={"white"}
								ref={refBasicDevelopmentFlow}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								Program Structure
							</Txt>
							<Txt
								fill={"white"}
								ref={refBasicDevelopmentFlow}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								Compiling
							</Txt>
							<Txt
								fill={"white"}
								ref={refBasicDevelopmentFlow}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								Executing
							</Txt>
						</Layout>
					</Layout>
				</Rect>

				<Rect
					layout
					width="90%"
					justifyContent="center"
					alignItems="center"
				>
					<Layout
						width={"80%"}
						layout
						direction={"column"}
						gap={40}
						alignItems={"start"}
						justifyContent={"center"}
					>
						<Txt fill={"white"} fontWeight={900}>
							General C development
						</Txt>

						<Layout
							width={"100%"}
							layout
							gap={60}
							direction={"row"}
							alignItems={"center"}
							justifyContent={"start"}
							wrap={"wrap"}
						>
							<Txt
								fill={"white"}
								ref={refBasicTypesAndRepresentations}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								ASCIIs and ASCII representation
							</Txt>
							<Txt
								fill={"white"}
								ref={refBasicTypesAndRepresentations}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								File streams
							</Txt>
							<Txt
								fill={"white"}
								ref={refBasicTypesAndRepresentations}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								Bytes
							</Txt>
							<Txt
								fill={"white"}
								ref={refBasicTypesAndRepresentations}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								Binary and hexadecimal notation
							</Txt>
							<Txt
								fill={"white"}
								ref={refBasicTypesAndRepresentations}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								C literal types: integer, float, character,
								string
							</Txt>
							<Txt
								fill={"white"}
								ref={refBasicTypesAndRepresentations}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								Truncation
							</Txt>
						</Layout>
					</Layout>
				</Rect>

				<Rect
					layout
					width="90%"
					justifyContent="center"
					alignItems="center"
				>
					<Layout
						width={"80%"}
						layout
						direction={"column"}
						gap={40}
						alignItems={"start"}
						justifyContent={"center"}
					>
						<Txt fill={"white"} fontWeight={900}>
							General C development
						</Txt>

						<Layout
							width={"100%"}
							layout
							gap={60}
							direction={"row"}
							alignItems={"center"}
							justifyContent={"start"}
						>
							<Txt
								fill={"white"}
								ref={refBasicControlFlow}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								For loop
							</Txt>
							<Txt
								fill={"white"}
								ref={refBasicControlFlow}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								While loop
							</Txt>
							<Txt
								fill={"white"}
								ref={refBasicControlFlow}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								Printing and formatting
							</Txt>
							<Txt
								fill={"white"}
								ref={refBasicControlFlow}
								opacity={0}
								fontSize={FONT_SIZE_THEME}
							>
								Symbolic Constants (Macro)
							</Txt>
						</Layout>
					</Layout>
				</Rect>
			</Layout>
		</BackgroundWrapper>,
	);

	// Transition
	yield* slideTransition(Direction.Right);
	yield* waitUntil("start");

	// Animate each element appearing with stagger
	let animations = [];
	for (let i = 0; i < refBasicDevelopmentFlow.length; i++) {
		animations.push(
			refBasicDevelopmentFlow[i].opacity(1, 1, easeInOutCubic),
		);
	}
	yield* sequence(
		0.5, // Stagger delay between each element
		...animations,
	);
	animations = [];
	yield* waitUntil("development");

	for (let i = 0; i < refBasicTypesAndRepresentations.length; i++) {
		animations.push(
			refBasicTypesAndRepresentations[i].opacity(1, 1, easeInOutCubic),
		);
	}
	yield* sequence(
		0.5, // Stagger delay between each element
		...animations,
	);
	animations = [];
	yield* waitUntil("types_representation");

	for (let i = 0; i < refBasicControlFlow.length; i++) {
		animations.push(refBasicControlFlow[i].opacity(1, 1, easeInOutCubic));
	}
	yield* sequence(
		0.5, // Stagger delay between each element
		...animations,
	);
	animations = [];
	yield* waitUntil("control_flow");
});
