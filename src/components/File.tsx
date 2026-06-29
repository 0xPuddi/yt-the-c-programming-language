import {
	Code,
	Img,
	Layout,
	Length,
	Rect,
	RectProps,
	Txt,
	initial,
	signal,
} from "@motion-canvas/2d";
import {
	ColorSignal,
	PossibleColor,
	SignalValue,
	SimpleSignal,
	all,
	createRefArray,
	createSignal,
} from "@motion-canvas/core";

import { C } from "@/components/C";
import { UnknownFile } from "@/components/UnkownFile";

import { C_BLUE, TERMINAL_BACKGROUND, VSCODE_BLUE, WHITE } from "@/utils/const";

import readingPepeRightLeft from "@/images/reading-pepe-right-to-left.png";

export enum FileType {
	None,
	C,
}

export interface FileProps extends RectProps {
	fileNames?: SignalValue<string[]>;
	fileTypes?: SignalValue<FileType[] | FileType>;
	baseEditorColor?: SignalValue<PossibleColor>;
	baseEditorBorderColor?: SignalValue<PossibleColor>;
	baseTextColor?: SignalValue<PossibleColor>;
	codeSize?: SignalValue<number>;
	opacityHidden?: SignalValue<number>;
	headersWidth?: SignalValue<Length>;
}

export class File extends Rect {
	@initial([])
	@signal()
	public declare readonly fileNames: SimpleSignal<string[], this>;

	@initial([])
	@signal()
	public declare readonly fileTypes: SimpleSignal<
		FileType[] | FileType,
		this
	>;

	@initial(TERMINAL_BACKGROUND)
	@signal()
	public declare readonly baseEditorColor: ColorSignal<this>;

	@initial(VSCODE_BLUE)
	@signal()
	public declare readonly baseEditorBorderColor: ColorSignal<this>;

	@initial(WHITE)
	@signal()
	public declare readonly baseTextColor: ColorSignal<this>;

	@initial(24)
	@signal()
	public declare readonly codeSize: SimpleSignal<number, this>;

	@initial(0.5)
	@signal()
	public declare readonly opacityHidden: SimpleSignal<number, this>;

	@initial("20%")
	@signal()
	public declare readonly headersWidth: SimpleSignal<Length, this>;

	private readonly refHeaderFiles = createRefArray<Txt>();
	private readonly refFilesLayoutCode = createRefArray<Layout>();
	private readonly refFilesCode = createRefArray<Code>();
	// private filesCodeSignals: SimpleSignal<string, void>[] = [];
	private fileIndexToSignalName: {
		[key: string]: { sig: SimpleSignal<string, void>; type: FileType };
	} = {};
	private currFile: number = 0;
	private sizeFiles: number = 0;
	// private capacityfiles: number = 10;

	public constructor(props?: FileProps) {
		super({
			layout: true,
			direction: "column",
			alignItems: "center",
			justifyContent: "center",
			// if any of the default is also specified here, they will be overriden
			...props,
		});

		// handling files prepping
		this.sizeFiles = this.fileNames().length;
		var fileTypesArr: FileType[] = [];
		if (Array.isArray(this.fileTypes())) {
			fileTypesArr = this.fileTypes() as FileType[];
		} else {
			fileTypesArr = Array.from({ length: this.sizeFiles }, (_) =>
				this.fileTypes(),
			) as FileType[];
		}
		var sizeFileTypes = fileTypesArr.length;

		for (let index = 0; index < this.sizeFiles; index++) {
			this.fileIndexToSignalName[`${index}` as string] = {
				sig: createSignal(this.fileNames()[index]),
				type:
					index <= sizeFileTypes
						? fileTypesArr[index]
						: FileType.None,
			};
		}

		this.add(
			<>
				<Layout width={"100%"} height={"5%"} zIndex={1}>
					{/* Header */}
					<Layout
						width={"100%"}
						layout
						alignItems={"center"}
						justifyContent={"start"}
						gap={5}
					>
						{/* Files headers */}
						{Object.keys(this.fileIndexToSignalName).map((k, i) => (
							<Rect
								ref={this.refHeaderFiles}
								width={this.headersWidth()}
								height={"100%"}
								fill={this.baseEditorBorderColor()}
								layout
								alignItems={"center"}
								justifyContent={"center"}
								padding={3}
								paddingBottom={0}
								opacity={i == 0 ? 1 : this.opacityHidden}
							>
								<Rect
									width={"100%"}
									height={"100%"}
									fill={this.baseEditorColor()}
									layout
									alignItems={"center"}
									justifyContent={"start"}
									paddingLeft={10}
									gap={10}
								>
									<Layout
										layout
										alignItems={"center"}
										justifyContent={"start"}
										gap={5}
									>
										{(() => {
											switch (
												this.fileIndexToSignalName[k]
													.type
											) {
												case FileType.C:
													return (
														<C
															color={C_BLUE}
															backgroundColor={this.baseEditorColor()}
															sizeFactor={0.05}
														/>
													);
												default:
													return (
														<UnknownFile
															backgroundColor={this.baseEditorColor()}
															sizeFactor={1.05}
														/>
													);
											}
										})()}
										<Txt
											paddingTop={2}
											fill={this.baseTextColor()}
											text={this.fileIndexToSignalName[
												k
											].sig()}
											fontSize={24}
										/>
									</Layout>
								</Rect>
							</Rect>
						))}
					</Layout>
				</Layout>

				{/* Body */}
				<Rect
					zIndex={0}
					width={"100%"}
					height={"95%"}
					fill={this.baseEditorBorderColor}
					layout
					alignItems={"center"}
					justifyContent={"center"}
					padding={3}
				>
					{/* implement */}

					<Rect
						width={"100%"}
						height={"100%"}
						fill={this.baseEditorColor()}
						padding={15}
						paddingLeft={25}
						layout
						alignItems={"center"}
						justifyContent={"start"}
					>
						{this.sizeFiles == 0 ? (
							// Empty background
							<Layout
								width={"100%"}
								height={"100%"}
								layout
								alignItems={"center"}
								justifyContent={"center"}
								direction={"column"}
								gap={10}
								opacity={0.6}
							>
								<Img src={readingPepeRightLeft} size={300} />

								<Layout
									layout
									alignItems={"center"}
									justifyContent={"center"}
								>
									<Txt
										fill={WHITE}
										text={"Create first a file"}
									/>
								</Layout>
							</Layout>
						) : (
							// Code files
							this.fileNames().map((_, i) => (
								// make it layout false bessides active
								<Layout
									width={"100%"}
									height={"100%"}
									ref={this.refFilesLayoutCode}
									opacity={i == 0 ? 1 : 0}
									layout={i == 0 ? true : false}
								>
									<Code
										ref={this.refFilesCode}
										fontSize={this.codeSize()}
									/>
								</Layout>
							))
						)}

						{/* Code file Idea
                            <Txt
							fill={WHITE}
							text={`1\n2\n3\n4\n5`}
							fontSize={this.codeSize()}
						/> */}
					</Rect>
				</Rect>
			</>,
		);
	}

	// Files Logic
	public *next_file(time: number = 1, opacity_speedup: number = 2) {
		if (this.currFile + 1 == this.sizeFiles) {
			return;
		}

		// move to the next
		// yield any generator function
		yield* this.idx_file(this.currFile + 1, time, opacity_speedup);
	}

	public *previous_file(time: number = 1, opacity_speedup: number = 2) {
		if (this.currFile - 1 < 0) {
			return;
		}

		// move to the previous
		// yield any generator function
		yield* this.idx_file(this.currFile - 1, time, opacity_speedup);
	}

	public *idx_file(
		idx: number = 0,
		time: number = 1,
		opacity_speedup: number = 2,
	) {
		if (idx >= 0 ? idx >= this.sizeFiles : Math.abs(idx) > this.sizeFiles) {
			return;
		}

		if (idx < 0) {
			idx = this.sizeFiles + idx;
		}

		// move to the next
		// index
		const prevFile = this.currFile;
		this.currFile = idx;

		yield* this.refFilesLayoutCode[prevFile].opacity(
			0,
			time / opacity_speedup,
		);
		yield* all(
			// hide current
			...this.hide(
				this.refHeaderFiles[prevFile],
				this.refFilesLayoutCode[prevFile],
				time,
			),

			// show next
			...this.show(
				this.refHeaderFiles[this.currFile],
				this.refFilesLayoutCode[this.currFile],
				time,
			),
		);
		yield* this.refFilesLayoutCode[this.currFile].opacity(
			1,
			time / opacity_speedup,
		);
	}

	// Non generator functions
	private show(h: Txt, l: Layout, time: number = 1) {
		return [h.opacity(1, time), l.layout(true, time)];
	}
	private hide(h: Txt, l: Layout, time: number = 1) {
		return [h.opacity(this.opacityHidden(), time), l.layout(false, time)];
	}

	// Code Logic, works based on the active file
	public getCodeCode() {
		if (this.sizeFiles == 0) {
			throw Error("No files to get code from");
		}

		return this.refFilesCode[this.currFile].code;
	}
	public getCode() {
		return this.refFilesCode[this.currFile];
	}
}
