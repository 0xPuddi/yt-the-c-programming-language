import {
	Circle,
	Layout,
	Length,
	NodeProps,
	Polygon,
	Rect,
	Txt,
	initial,
	signal,
	Node,
} from "@motion-canvas/2d";
import {
	Reference,
	SignalGenerator,
	SignalValue,
	SimpleSignal,
	createRef,
	createSignal,
	loop,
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

export interface cTerminalProps extends NodeProps {
	width?: SignalValue<Length>;
	height?: SignalValue<Length>;
	name?: SignalValue<string>;
	userName?: SignalValue<string>;
	separationChar?: SignalValue<string>;
	circleSize: SignalValue<number>;
}

type Line = {
	output: boolean;
	content: string;
};

// SX element implicitly has type 'any' because no interface 'JSX.IntrinsicElements' exists.ts(7026)
export class cTerminal extends Node {
	@initial("45%")
	@signal()
	public declare readonly width: SimpleSignal<Length>;

	@initial("100%")
	@signal()
	public declare readonly height: SimpleSignal<Length>;

	@initial("Terminal")
	@signal()
	public declare readonly name: SimpleSignal<string>;

	@initial("anon")
	@signal()
	public declare readonly userName: SimpleSignal<string>;

	@initial("$")
	@signal()
	public declare readonly separationChar: SimpleSignal<string>;

	@initial(25)
	@signal()
	public declare readonly circleSize: SimpleSignal<number>;

	private readonly refLastLineRect = createRef<Rect>();
	private readonly lrefLine = createRef<Txt>();
	private readonly sigLines = createSignal<Line[]>([
		{
			output: false,
			content: "ls",
		},
		{
			output: true,
			content: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi repellendus cupiditate quam harum eveniet modi mollitia cumque tempora accusantium asperiores fugiat facilis, laborum nisi distinctio earum, magnam ab, alias qui.`,
		},
		{
			output: false,
			content: "",
		},
	]);

	public constructor(props: cTerminalProps) {
		super({});

		const { width, height, name, userName, separationChar } = props;
		const CIRCLE_SIZE = props.circleSize as number;

		this.add(
			<Layout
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
							text={name}
						/>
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
						this.sigLines().map((l, i) =>
							l.output ? (
								<Layout
									layout
									alignItems={"center"}
									justifyContent={"start"}
									gap={5}
								>
									<Txt
										ref={this.lrefLine}
										fontSize={24}
										textWrap={true}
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
											ref={this.lrefLine}
											fontSize={24}
											textWrap={true}
											text={l.content}
											fill={WHITE}
										/>
										{i + 1 == this.sigLines().length ? (
											<Rect
												ref={this.refLastLineRect}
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
			</Layout>,
		);
	}

	// clears all terminal lines
	public *clear(time: number = 1) {
		return this.sigLines([], time);
	}

	// const loggr = useLogger();
	// Pushes a line immediately to the terminal output
	public push(
		output: boolean,
		content: string,
		time: number = 1,
	): (SignalGenerator<Line[], Line[]> | SignalGenerator<number, number>)[] {
		var lastRef: Reference<Rect> | null = null;
		if (this.refLastLineRect() != undefined) {
			lastRef = this.refLastLineRect;
		}

		return lastRef == null
			? [this.sigLines([...this.sigLines(), { output, content }], time)]
			: ([
					this.sigLines([...this.sigLines(), { output, content }]),
					lastRef().opacity(0, 1),
				] as (
					| SignalGenerator<Line[], Line[]>
					| SignalGenerator<number, number>
				)[]);
	}

	// Pushes an empty line and return its reference, useful for more complex line animations
	public *pushEmpty(output: boolean, time: number = 1) {
		return this.push(output, "", time);
	}

	public routine() {
		return loop(Infinity, () => {
			if (this.refLastLineRect() != undefined) {
				return this.refLastLineRect().opacity(0, 0.3).to(1, 0.3);
			}
		});
	}
}
