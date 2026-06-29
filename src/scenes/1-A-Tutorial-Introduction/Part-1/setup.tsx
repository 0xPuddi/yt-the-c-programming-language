import { makeScene2D, Img, Layout, Txt, Circle } from "@motion-canvas/2d";
import {
	Direction,
	all,
	any,
	createRef,
	createSignal,
	slideTransition,
	waitUntil,
} from "@motion-canvas/core";

import {
	BackgroundWrapper,
	DEFAULT_BACKGROUND_COLOR,
} from "@/layout/background";

import vsCode from "@/images/vscode-original.svg";
import ComputerPepe from "@/images/spit-keyboard-pepe-cut.png";

import { SetupBulletList } from "@/components/SetupBulletList";

const DURATION = 5;

export default makeScene2D(function* (view) {
	const circleProp = createRef<Circle>();
	const circleChildrenProps = Array.from(
		{ length: 3 }, () => createRef<Circle>(),
	);
	const bulletListChildrenProps = Array.from(
		{ length: 3 }, () => createRef<Layout>(),
	);

	const CIRCLE_SIZE = createSignal(800);
	const ORBITER_SCALE_FACTOR = 250 / 800;
	const CARD = {
		x: 1050,
		y: 400,
	};
	const BACKSPACE = -50;

	view.add(
		<BackgroundWrapper>
			<Layout>
				<Circle
					ref={circleProp}
					size={CIRCLE_SIZE()}
					fill={"#ffffff"}
					layout
					alignItems={"center"}
					justifyContent={"center"}
					y={-15}
				>
					<Circle
						size={CIRCLE_SIZE() - 5}
						fill={DEFAULT_BACKGROUND_COLOR}
						layout
					>
						{/* VSCODE */}
						<Circle
							ref={circleChildrenProps[0]}
							size={CIRCLE_SIZE() * ORBITER_SCALE_FACTOR}
							fill={"#ffffff"}
							layout={false}
							y={CIRCLE_SIZE() / 2}
						>
							<Layout
								layout
								alignItems={"center"}
								justifyContent={"center"}
								width={"100%"}
								height={"100%"}
							>
								<Img scale={1.2} src={vsCode} />
							</Layout>

							<Layout
								ref={bulletListChildrenProps[0]}
								opacity={0}
								x={BACKSPACE}
							>
								<SetupBulletList
									CARD={CARD}
									ORBITER_SCALE_FACTOR={ORBITER_SCALE_FACTOR}
									CIRCLE_SIZE={CIRCLE_SIZE()}
									listTxts={[
										"Text Editor",
										"VSCode",
										"Any other code editor works",
										"TextEdit or Windows Notepad",
									]}
								/>
							</Layout>
						</Circle>

						{/* CLANG */}
						<Circle
							ref={circleChildrenProps[1]}
							size={CIRCLE_SIZE() * ORBITER_SCALE_FACTOR}
							fill={"#ffffff"}
							layout={false}
							x={CIRCLE_SIZE() / Math.PI + 70}
							y={-(CIRCLE_SIZE() / Math.PI) + 40}
						>
							<Layout
								layout
								alignItems={"center"}
								justifyContent={"center"}
								width={"100%"}
								height={"100%"}
							>
								<Txt fontSize={69} fontWeight={700}>
									clang
								</Txt>
							</Layout>

							<Layout
								ref={bulletListChildrenProps[1]}
								opacity={0}
								x={BACKSPACE}
							>
								<SetupBulletList
									CARD={CARD}
									ORBITER_SCALE_FACTOR={ORBITER_SCALE_FACTOR}
									CIRCLE_SIZE={CIRCLE_SIZE()}
									listTxts={[
										"You need a compiler such as clang",
										"`clang -v`",
										"`cc -v` or `gcc -v`",
										"linux/macOS: brew.sh and `brew install llvm`",
										"windows: see video description",
									]}
								/>
							</Layout>
						</Circle>

						{/* PEPE */}
						<Circle
							ref={circleChildrenProps[2]}
							size={CIRCLE_SIZE() * ORBITER_SCALE_FACTOR}
							fill={"#ffffff"}
							layout={false}
							x={-(CIRCLE_SIZE() / Math.PI + 70)}
							y={-(CIRCLE_SIZE() / Math.PI) + 40}
						>
							<Layout
								layout
								alignItems={"center"}
								justifyContent={"center"}
								width={"100%"}
								height={"100%"}
							>
								<Img scale={0.17} src={ComputerPepe} />
							</Layout>
							<Layout
								ref={bulletListChildrenProps[2]}
								opacity={0}
								x={BACKSPACE}
							>
								<SetupBulletList
									CARD={CARD}
									ORBITER_SCALE_FACTOR={ORBITER_SCALE_FACTOR}
									CIRCLE_SIZE={CIRCLE_SIZE()}
									listTxts={[
										"Program along with me",
										"Fail, fail and fail",
									]}
								/>
							</Layout>
						</Circle>
					</Circle>
				</Circle>
			</Layout>
		</BackgroundWrapper>,
	);

	var rotation = 0;

	yield* slideTransition(Direction.Right);

	yield* waitUntil("start");

	circleChildrenProps[0]().zIndex(1);
	yield* any(
		circleProp()
			.absoluteRotation(rotation, 0)
			.to(rotation + 360 / 3, DURATION),

		...circleChildrenProps.map((ref) =>
			ref()
				.rotation(-rotation, 0)
				.to(-(rotation + 360 / 3), DURATION),
		),
	);
	yield* all(
		bulletListChildrenProps[0]().x(0, 0.7),
		bulletListChildrenProps[0]().opacity(1, 0.7),
	);

	yield* waitUntil("setup1");
	yield* all(
		bulletListChildrenProps[0]().x(BACKSPACE, 0.7),
		bulletListChildrenProps[0]().opacity(0, 0.7),
	);

	rotation += 360 / 3;
	circleChildrenProps[0]().zIndex(0);
	circleChildrenProps[1]().zIndex(1);

	yield* any(
		circleProp()
			.absoluteRotation(rotation, 0)
			.to(rotation + 360 / 3, DURATION),

		...circleChildrenProps.map((ref) =>
			ref()
				.rotation(-rotation, 0)
				.to(-(rotation + 360 / 3), DURATION),
		),
	);
	yield* all(
		bulletListChildrenProps[1]().x(0, 0.7),
		bulletListChildrenProps[1]().opacity(1, 0.7),
	);

	yield* waitUntil("setup2");
	yield* all(
		bulletListChildrenProps[1]().x(BACKSPACE, 0.7),
		bulletListChildrenProps[1]().opacity(0, 0.7),
	);

	rotation += 360 / 3;
	circleChildrenProps[1]().zIndex(0);
	circleChildrenProps[2]().zIndex(1);

	yield* any(
		circleProp().absoluteRotation(rotation, 0).to(0, DURATION),

		...circleChildrenProps.map((ref) =>
			ref().rotation(-rotation, 0).to(-360, DURATION),
		),
	);
	yield* all(
		bulletListChildrenProps[2]().x(0, 0.7),
		bulletListChildrenProps[2]().opacity(1, 0.7),
	);

	yield* waitUntil("setup3");

	yield* all(
		bulletListChildrenProps[2]().x(BACKSPACE, 0.7),
		bulletListChildrenProps[2]().opacity(0, 0.7),
	);
	yield* waitUntil("end");
});
