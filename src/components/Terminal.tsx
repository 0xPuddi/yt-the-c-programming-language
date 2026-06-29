import {
	Circle,
	Layout,
	Length,
	Polygon,
	Rect,
	Txt,
	Node,
	PropertyMetadata,
} from "@motion-canvas/2d";
import {
	PossibleVector2,
	Reference,
	SignalGenerator,
	SimpleSignal,
	ThreadGenerator,
	Vector2,
	createRef,
	createSignal,
	loop,
	useLogger,
} from "@motion-canvas/core";

import {
	BLACK,
	CLOSE_RED,
	RESIZE_GREEN,
	REST_YELLOW,
	TERMINAL_BACKGROUND,
	TERMINAL_BAR_BACKGROUND,
	TERMINAL_BAR_TEXT,
	WHITE,
} from "@/utils/const";

type Line = {
	output: boolean;
	content: string;
};

// I want to be able to make the terminal write character by character on each line
export function ConstructorTerminal({
	width = "45%",
	height = "70%",
	name = "Terminal",
	userName = "anon",
	separationChar = "$",
	defaultPos = { x: 0, y: 0 },
}: {
	width?: Length;
	height?: Length;
	name?: string;
	userName?: string;
	separationChar?: string;
	defaultPos?: { x: number; y: number };
}): {
	Terminal: Node;
	terApi: {
		// Term
		show: (time?: number) => SignalGenerator<number, number>;
		hide: (time?: number) => SignalGenerator<number, number>;
		position: (
			x: number,
			y: number,
			time?: number,
		) => SignalGenerator<PossibleVector2, Vector2>;
		// Lines
		clear: (time: number) => SignalGenerator<Line[], Line[]>;
		push: (
			content?: string,
			output?: boolean,
			time?: number,
		) => (
			| SignalGenerator<Line[], Line[]>
			| SignalGenerator<number, number>
		)[];
		pushEmpty: (
			output?: boolean,
			time?: number,
		) => (
			| SignalGenerator<Line[], Line[]>
			| SignalGenerator<number, number>
		)[];
		// getLastLineRef: () => Reference<Txt>;
		routine: ThreadGenerator;
		removeCursor: () => Generator<
			{
				meta: PropertyMetadata<any>;
				signal: SimpleSignal<any>;
				key: string;
			},
			void,
			unknown
		>;
	};
} {
	const CIRCLE_SIZE = 25;

	// Terminal Layout
	const refTerminal = createRef<Layout>();

	const show = (time: number = 1) => {
		return refTerminal().opacity(1, time);
	};
	const hide = (time: number = 1) => {
		return refTerminal().opacity(0, time);
	};
	const position = (x: number, y: number, time: number = 1) => {
		return refTerminal().position([x, y], time);
	};

	// Terminal Lines
	const refLastLineRect = createRef<Rect>();
	const lrefLine = createRef<Txt>();
	const sigLines = createSignal<Line[]>([
		// {
		// 	output: false,
		// 	content: "ls",
		// },
		// {
		// 	output: true,
		// 	content: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi repellendus cupiditate quam harum eveniet modi mollitia cumque tempora accusantium asperiores fugiat facilis, laborum nisi distinctio earum, magnam ab, alias qui.`,
		// },
		// {
		// 	output: false,
		// 	content: "",
		// },
	]);

	// clears all terminal lines
	const clear = (time: number = 1) => sigLines([], time);

	// const loggr = useLogger();
	// Pushes a line immediately to the terminal output
	const push = (
		content: string = "",
		output: boolean = false,
		time: number = 1,
	) => {
		var lastRef: Reference<Rect> | null = null;
		if (refLastLineRect() != undefined) {
			lastRef = refLastLineRect;
		}

		const log = useLogger();
		log.debug({
			message: "push terminal",
			object: {
				content,
			},
		});

		return lastRef == null
			? [sigLines([...sigLines(), { output, content }], time)]
			: ([
					sigLines([...sigLines(), { output, content }]),
					lastRef().opacity(0, 1),
				] as (
					| SignalGenerator<Line[], Line[]>
					| SignalGenerator<number, number>
				)[]);
	};

	// Pushes an empty line
	const pushEmpty = (output: boolean = false, time: number = 1) => {
		return push("", output, time);
	};

	const removeCursor = function* () {
		yield* refLastLineRect().remove();
	};

	// This is glitchy
	// const getLastLineRef = () => {
	// 	return lrefLine;
	// };

	const view = (
		<Layout
			position={defaultPos}
			ref={refTerminal}
			opacity={0}
			width={width}
			height={height}
			layout
			direction={"column"}
			shadowColor={BLACK}
			shadowBlur={50}
		>
			<Rect
				width={"100%"}
				height={"7%"}
				layout
				fill={TERMINAL_BAR_BACKGROUND}
				padding={10}
				paddingLeft={20}
				paddingRight={20}
				radius={[20, 20, 0, 0]}
			>
				<Layout
					layout
					justifyContent={"space-evenly"}
					alignItems={"center"}
					gap={15}
				>
					<Circle fill={CLOSE_RED} size={CIRCLE_SIZE} layout>
						<Rect
							fill={BLACK}
							size={CIRCLE_SIZE * 0.6}
							width={2}
							layout={false}
							rotation={45}
						/>
						<Rect
							fill={BLACK}
							size={CIRCLE_SIZE * 0.6}
							width={2}
							layout={false}
							rotation={-45}
						/>
					</Circle>
					<Circle fill={REST_YELLOW} size={CIRCLE_SIZE}>
						<Rect
							fill={BLACK}
							size={CIRCLE_SIZE * 0.6}
							width={2}
							layout={false}
							rotation={90}
						/>
					</Circle>
					<Circle fill={RESIZE_GREEN} size={CIRCLE_SIZE} layout>
						<Polygon
							sides={3}
							size={CIRCLE_SIZE * 0.5}
							fill={BLACK}
							layout={false}
							rotation={-45}
							position={-3.25}
						/>
						<Polygon
							sides={3}
							size={CIRCLE_SIZE * 0.5}
							fill={BLACK}
							layout={false}
							rotation={135}
							position={3.25}
						/>
					</Circle>
				</Layout>

				<Layout layout={false}>
					<Txt
						fill={TERMINAL_BAR_TEXT}
						fontWeight={700}
						fontSize={32}
					>
						{name}
					</Txt>
				</Layout>
			</Rect>
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				direction={"column"}
				alignItems={"start"}
				fill={TERMINAL_BACKGROUND}
				padding={5}
				paddingLeft={20}
				radius={[0, 0, 20, 20]}
				gap={1}
			>
				{() =>
					sigLines().map((l, i) =>
						l.output ? (
							<Layout
								layout
								alignItems={"center"}
								justifyContent={"start"}
								gap={5}
							>
								<Txt
									ref={lrefLine}
									fontSize={24}
									textWrap={"pre"}
									text={l.content}
									fill={WHITE}
								/>
							</Layout>
						) : (
							<Layout
								layout
								alignItems={"center"}
								justifyContent={"start"}
								gap={5}
							>
								<Layout
									height={"100%"}
									layout
									alignItems={"start"}
									gap={10}
								>
									<Txt
										fontSize={24}
										text={userName}
										fill={WHITE}
									/>
									<Txt
										fontSize={24}
										text={separationChar}
										fill={WHITE}
									/>
								</Layout>
								<Layout
									height={"100%"}
									layout
									alignItems={"center"}
									justifyContent={"center"}
									gap={2}
								>
									<Txt
										ref={lrefLine}
										fontSize={24}
										textWrap={"pre"}
										text={l.content}
										fill={WHITE}
									/>
									{i + 1 == sigLines().length ? (
										<Rect
											ref={refLastLineRect}
											width={10}
											height={"80%"}
											fill={WHITE}
										/>
									) : (
										<></>
									)}
								</Layout>
							</Layout>
						),
					)
				}
			</Rect>
		</Layout>
	);

	const routine = loop(Infinity, () => {
		if (refLastLineRect() != undefined) {
			return refLastLineRect().opacity(0, 0.3).to(1, 0.3);
		}
	});

	return {
		Terminal: view,
		terApi: {
			show,
			hide,
			position,
			clear,
			push,
			pushEmpty,
			// getLastLineRef,
			removeCursor,
			routine,
		},
	};
}
