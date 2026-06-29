import {
	Layout,
	LayoutProps,
	Length,
	Rect,
	initial,
	signal,
	Node,
} from "@motion-canvas/2d";
import {
	ColorSignal,
	PossibleColor,
	SignalValue,
	SimpleSignal,
	all,
	createRefArray,
} from "@motion-canvas/core";

import {
	ACCENT
} from "@/utils/const";

export type rcVec =
	| {
			r: number;
			c: number;
	  }
	| [r: number, c: number];

export interface TableProps extends LayoutProps {
	columns?: SignalValue<number>;
	rows?: SignalValue<number>;
	bordersColor?: SignalValue<PossibleColor>;
	borderWidth?: SignalValue<Length>;
}

export class Table extends Layout {
	@initial(3)
	@signal()
	public declare readonly columns: SimpleSignal<number, this>;

	// @initial("100%")
	// @signal()
	// public declare readonly columnsSizes: SimpleSignal<Length | Length[], this>;

	@initial(3)
	@signal()
	public declare readonly rows: SimpleSignal<number, this>;

	// @initial("100%")
	// @signal()
	// public declare readonly rowsSizes: SimpleSignal<Length | Length[], this>;

	@initial(ACCENT)
	@signal()
	public declare readonly bordersColor: ColorSignal<this>;

	@initial(5)
	@signal()
	public declare readonly borderWidth: SimpleSignal<Length, this>;

	// @initial(ACCENT)
	// @signal()
	// public declare readonly topRow: ColorSignal<this>;

	private refMatrixTable = createRefArray<Rect>();

	public constructor(props?: TableProps) {
		// why if in a node with layout his 100% takes as much space as the view instead of the parent
		super({
			width: "100%",
			height: "100%",
			layout: true,
			alignItems: "center",
			justifyContent: "center",
			direction: "column",
			...props,
		});

		const borderWidthColumns = this.isPercentage(this.borderWidth())
			? this.width() * this.lengthToNumber(this.borderWidth())
			: (this.borderWidth() as number);
		const borderHeightRows = this.isPercentage(this.borderWidth())
			? this.height() * this.lengthToNumber(this.borderWidth())
			: (this.borderWidth() as number);

		const totalBorderWidthColumns =
			(this.columns() + 1) * borderWidthColumns;
		const totalBorderHeightRows = (this.rows() + 1) * borderHeightRows;

		const eWidth =
			(this.width() - totalBorderWidthColumns) / this.columns();
		const eHeight = (this.height() - totalBorderHeightRows) / this.rows();

		this.add(
			<>
				{Array.from({ length: this.rows() }).map((_, r) => (
					<Layout
						layout
						alignItems={"center"}
						justifyContent={"center"}
						direction={"row"}
					>
						{Array.from({ length: this.columns() }).map((_, c) => {
							if (
								c == this.columns() - 1 &&
								r == this.rows() - 1
							) {
								return (
									<Layout
										layout
										alignItems={"center"}
										justifyContent={"center"}
										direction={"row"}
									>
										{/* left */}
										<Rect
											width={borderWidthColumns}
											height={
												eHeight + borderHeightRows * 2
											}
											fill={this.bordersColor}
										/>
										<Layout
											layout
											alignItems={"center"}
											justifyContent={"center"}
											direction={"column"}
										>
											{/* top */}
											<Rect
												width={eWidth}
												height={borderHeightRows}
												fill={this.bordersColor}
											/>
											<Rect
												ref={this.refMatrixTable}
												width={eWidth}
												height={eHeight}
											/>
											{/* bottom */}
											<Rect
												width={eWidth}
												height={borderHeightRows}
												fill={this.bordersColor}
											/>
										</Layout>
										{/* right */}
										<Rect
											width={borderWidthColumns}
											height={
												eHeight + borderHeightRows * 2
											}
											fill={this.bordersColor}
										/>
									</Layout>
								);
							}

							if (c == this.columns() - 1) {
								// left, top, right
								return (
									<Layout
										layout
										alignItems={"center"}
										justifyContent={"center"}
										direction={"row"}
									>
										{/* left */}
										<Rect
											width={borderWidthColumns}
											// only one top/bottom border
											height={
												eHeight + borderHeightRows * 1
											}
											fill={this.bordersColor}
										/>
										<Layout
											layout
											alignItems={"center"}
											justifyContent={"center"}
											direction={"column"}
										>
											{/* top */}
											<Rect
												width={eWidth}
												height={borderHeightRows}
												fill={this.bordersColor}
											/>
											<Rect
												ref={this.refMatrixTable}
												width={eWidth}
												height={eHeight}
											/>
										</Layout>
										{/* right */}
										<Rect
											width={borderWidthColumns}
											// only one top/bottom border
											height={
												eHeight + borderHeightRows * 1
											}
											fill={this.bordersColor}
										/>
									</Layout>
								);
							}

							if (r == this.rows() - 1) {
								// left, top, bottom
								return (
									<Layout
										layout
										alignItems={"center"}
										justifyContent={"center"}
										direction={"row"}
									>
										{/* left */}
										<Rect
											width={borderWidthColumns}
											height={
												eHeight + borderHeightRows * 2
											}
											fill={this.bordersColor}
										/>
										<Layout
											layout
											alignItems={"center"}
											justifyContent={"center"}
											direction={"column"}
										>
											{/* top */}
											<Rect
												width={eWidth}
												height={borderHeightRows}
												fill={this.bordersColor}
											/>
											<Rect
												ref={this.refMatrixTable}
												width={eWidth}
												height={eHeight}
											/>
											{/* bottom */}
											<Rect
												width={eWidth}
												height={borderHeightRows}
												fill={this.bordersColor}
											/>
										</Layout>
									</Layout>
								);
							}

							// left, top
							return (
								<Layout
									layout
									alignItems={"center"}
									justifyContent={"center"}
									direction={"row"}
								>
									{/* left */}
									<Rect
										width={borderWidthColumns}
										// only one top/bottom border
										height={eHeight + borderHeightRows * 1}
										fill={this.bordersColor}
									/>
									<Layout
										layout
										alignItems={"center"}
										justifyContent={"center"}
										direction={"column"}
									>
										{/* top */}
										<Rect
											width={eWidth}
											height={borderHeightRows}
											fill={this.bordersColor}
										/>
										<Rect
											ref={this.refMatrixTable}
											width={eWidth}
											height={eHeight}
										/>
									</Layout>
								</Layout>
							);
						})}
					</Layout>
				))}
			</>,
		);
	}

	// Bullet List Logic
	public *insertElement(cell: rcVec, element: Node, time: number = 1) {
		const idx = this.mIndex(cell);

		element.opacity(0);
		this.refMatrixTable[idx].add(element);
		yield* element.opacity(1, time);
	}

	public *removeElement(cell: rcVec, time: number = 1) {
		const idx = this.mIndex(cell);
		yield* this.refMatrixTable[idx].opacity(0, time);
		this.refMatrixTable[idx].removeChildren();
	}

	public insertElements(cell: rcVec[], element: Node[], time: number = 1) {
		if (cell.length < element.length) {
			throw Error(`Unable to fit ${element.length} elements within ${cell.length} cell spaces`);
		}

		const idxs = cell.map((c) => this.mIndex(c));
		const elms = element.map((el) => el.opacity(0));

		for (let i = 0; i < idxs.length; i++) {
			this.refMatrixTable[idxs[i]].add(elms[i]);
		}

		return elms.map((e) => e.opacity(1, time));
	}

	public *removeElements(cell: rcVec[], time: number = 1) {
		const idxs = cell.map((c) => this.mIndex(c));

		yield* all(
			...idxs.map((idx) => this.refMatrixTable[idx].opacity(0, time)),
		);
		idxs.map((idx) => this.refMatrixTable[idx].removeChildren());
	}

	public getCell(cell: rcVec) {
		return this.refMatrixTable[this.mIndex(cell)];
	}

	private mIndex(cell: rcVec): number {
		let r = Array.isArray(cell) ? cell[0] : cell.r;
		let c = Array.isArray(cell) ? cell[1] : cell.c;

		if (
			(r >= 0 ? r > this.rows() - 1 : Math.abs(r) > this.rows()) ||
			(c >= 0 ? c > this.columns() - 1 : Math.abs(c) > this.columns())
		) {
			return 0;
		}

		// index backwards
		if (r < 0) {
			r = this.rows() + r;
		}
		if (c < 0) {
			c = this.columns() + c;
		}

		return this.columns() * r + c;
	}

	private isPercentage(l: Length): boolean {
		if (typeof l === "number") {
			return false;
		}

		return true;
	}

	private lengthToNumber(l: Length): number {
		if (typeof l === "number") {
			return l;
		}

		return parseFloat(l) / 100;
	}
}
