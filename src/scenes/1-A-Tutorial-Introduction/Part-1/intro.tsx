import { makeScene2D, Img, Layout, Txt } from "@motion-canvas/2d";
import { all, createRef, waitFor } from "@motion-canvas/core";

import { BackgroundWrapper } from "@/layout/background";

import { C } from "@/components/C";
import { ScreamingPepe } from "@/components/ScreamingPepe";
import { C_BLUE } from "@/utils/const";

import readingPepeRightLeft from "@/images/reading-pepe-right-to-left.png";

const DURATION = 50;

export default makeScene2D(function* (view) {
	// to animate we need a reference to the object
	const imgLayout = createRef<Layout>();

	// add element to the scene
	view.add(
		<BackgroundWrapper>
			<Layout
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
				direction={"column"}
				gap={30}
			>
				<Layout
					alignItems={"center"}
					justifyContent={"center"}
					direction={"column"}
					gap={25}
				>
					<Txt
						text="THE"
						fontSize={100}
						fontWeight={300}
						fill="#ffffff"
						fontFamily="Serif"
						opacity={1}
					/>

					<C sizeFactor={0.85} color={C_BLUE} />

					<Layout
						layout
						alignItems={"center"}
						justifyContent={"center"}
						direction={"column"}
					>
						<Txt
							text="PROGRAMMING"
							fontSize={86}
							fontWeight={300}
							fill="#ffffff"
							fontFamily="Serif"
							opacity={1}
						/>
						<Txt
							text="LANGUAGE"
							fontSize={86}
							fontWeight={300}
							fill="#ffffff"
							fontFamily=" Serif"
							opacity={1}
						/>
					</Layout>
				</Layout>

				<Layout
					layout
					direction={"column"}
					gap={5}
					alignItems={"center"}
					justifyContent={"center"}
				>
					<Txt
						text="1 - A Tutorial Introduction"
						fontSize={80}
						fontWeight={300}
						fill="#ffffff"
						fontFamily="Serif"
						opacity={1}
					/>
					<Txt
						text="Part 1"
						fontSize={72}
						fontWeight={300}
						fill="#ffffff"
						fontFamily="Serif"
						opacity={1}
					/>
				</Layout>
			</Layout>

			<Layout ref={imgLayout} width={"100%"} height={"100%"}>
				<Img
					src={readingPepeRightLeft}
					scale={0.5}
					position={{
						x: 730,
						y: 390,
					}}
				/>
			</Layout>
		</BackgroundWrapper>,
	);

	yield* all(
		ScreamingPepe(
			imgLayout,
			0.3,
			-800,
			280,
			DURATION
		),
		waitFor(DURATION),
	);
});
