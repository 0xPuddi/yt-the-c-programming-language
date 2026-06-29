import { Layout, LayoutProps, Rect, initial, signal } from "@motion-canvas/2d";
import {
	ColorSignal,
	PossibleColor,
	SignalValue,
	SimpleSignal,
	createRef,
	map,
	tween,
} from "@motion-canvas/core";
import { ACCENT } from "@/utils/const";

export interface ProgressBarProps extends LayoutProps {
	barColor?: SignalValue<PossibleColor>;
	progressTime?: SignalValue<number>;
	barHeight?: SignalValue<number>;
}

export class ProgressBar extends Layout {
	@initial(ACCENT)
	@signal()
	public declare readonly barColor: ColorSignal<this>;

	@initial(20)
	@signal()
	public declare progressTime: SimpleSignal<number, this>;

	@initial(50)
	@signal()
	public declare readonly barHeight: SimpleSignal<number, this>;

	private refBar = createRef<Rect>();

	public constructor(props?: ProgressBarProps) {
		super({
			width: "100%",
			height: "100%",
			layout: true,
			alignItems: "end",
			justifyContent: "start",
			...props,
		});

		this.add(
			<Rect
				ref={this.refBar}
				height={this.barHeight}
				width={"0%"}
				fill={this.barColor}
			/>,
		);
	}

	// Bullet List Logic
	public changeProgressTime(newProgressTime: number) {
		this.progressTime(newProgressTime);
	}

	public *runBar() {
		yield* tween(this.progressTime(), (val) =>
			this.refBar().width(`${map(0, 100, val)}%`),
		);
	}

	public *resetBar() {
		yield* tween(1, (val) => this.refBar().width(`${map(100, 0, val)}%`));
	}

	public *resetBarUnblocking() {
		yield tween(1, (val) => this.refBar().width(`${map(100, 0, val)}%`));
	}
}
