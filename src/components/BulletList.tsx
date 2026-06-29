import {
	Circle,
	Layout,
	Length,
	Rect,
	RectProps,
	Txt,
	initial,
	signal,
} from "@motion-canvas/2d";
import {
	SignalValue,
	SimpleSignal,
	all,
	createRef,
	useLogger,
} from "@motion-canvas/core";

import { WHITE } from "@/utils/const";

export interface BulletListProps extends RectProps {
	listParagraphs?: SignalValue<string[]>;
	paddingLeftList?: SignalValue<number>;
	paddingTopList?: SignalValue<number>;
	pointsSize?: SignalValue<Length>;
	paddingRightList?: SignalValue<number>;
	fontsSize?: SignalValue<number>;
	pointsWidth?: SignalValue<Length>;
	gapList?: SignalValue<Length>;
}

export class BulletList extends Rect {
	@initial([])
	@signal()
	public declare readonly listParagraphs: SimpleSignal<string[], this>;

	@initial(150)
	@signal()
	public declare readonly paddingLeftList: SimpleSignal<number, this>;

	@initial(200)
	@signal()
	public declare readonly paddingTopList: SimpleSignal<number, this>;

	@initial(100)
	@signal()
	public declare readonly paddingRightList: SimpleSignal<number, this>;

	@initial(40)
	@signal()
	public declare readonly pointsSize: SimpleSignal<Length, this>;

	@initial(40)
	@signal()
	public declare readonly fontsSize: SimpleSignal<number, this>;

	@initial("10%")
	@signal()
	public declare readonly gapList: SimpleSignal<Length, this>;

	private refLayout = createRef<Layout>();

	public constructor(props?: BulletListProps) {
		super({
			width: "100%",
			height: "100%",
			...props,
		});

		this.add(
			<Layout
				height={"100%"}
				width={"100%"}
				ref={this.refLayout}
				layout
				alignItems={"start"}
				justifyContent={"start"}
				direction={"column"}
				textWrap={true}
				paddingLeft={this.paddingLeftList}
				paddingTop={this.paddingTopList}
				paddingRight={this.paddingRightList}
				gap={this.gapList}
			>
				{this.listParagraphs().map((p) => (
					<Layout
						layout
						alignItems={"center"}
						justifyContent={"start"}
						direction={"row"}
						gap={20}
					>
						<Layout
							width={50}
							height={50}
							layout
							alignItems={"center"}
							justifyContent={"center"}
						>
							<Circle fill={WHITE} size={this.pointsSize} />
						</Layout>
						<Txt fontSize={this.fontsSize} fill={WHITE} text={p} />
					</Layout>
				))}
			</Layout>,
		);
	}

	// Bullet List Logic
	public *add_bullet(paragraph: string, time: number = 1) {
		const lyt = createRef<Layout>();

		const l = useLogger();
		l.info(paragraph);

		this.refLayout().add(
			<Layout
				ref={lyt}
				layout
				alignItems={"center"}
				justifyContent={"start"}
				direction={"row"}
				opacity={0}
				gap={20}
			>
				<Layout
					width={50}
					height={50}
					layout
					alignItems={"center"}
					justifyContent={"center"}
				>
					<Circle fill={WHITE} size={this.pointsSize} />
				</Layout>
				<Txt fontSize={this.fontsSize} fill={WHITE} text={paragraph} />
			</Layout>,
		);

		yield* all(lyt().opacity(1, time));
	}

	public clear_bullets() {
		this.refLayout().removeChildren();
	}
}
