import {
	Layout,
	Txt,
	makeScene2D,
	Node,
	Code,
	lines,
	Rect,
	CODE,
	Latex,
	word,
} from "@motion-canvas/2d";
import {
	DEFAULT,
	Direction,
	all,
	chain,
	createRef,
	createRefArray,
	slideTransition,
	useLogger,
	waitFor,
	waitUntil,
} from "@motion-canvas/core";

import {
	BackgroundWrapper,
	DEFAULT_BACKGROUND_COLOR,
} from "@/layout/background";

import { File, FileType } from "@/components/File";
import { BulletList } from "@/components/BulletList";
import { ProgressBar } from "@/components/ProgressBar";
import { Table, rcVec } from "@/components/Table";
import { CenteredLayout } from "@/components/CenteredLayout";
import { ConstructorTerminal } from "@/components/Terminal";

import { getByteColorByIndexFromPalette } from "@/utils/bytes";
import { numberToStringQuartetBit, toSignedBinary } from "@/utils/bits";
import {
	binaryToHexLabeled,
	hexToNumber,
	numberToHex,
	randomHexValues,
} from "@/utils/hex";
import {
	BLACK,
	EXERCISE_TIME,
	HEX_PER_BYTE,
	INT_32_BYTES_SIZE_BITS,
	TERMINAL_BACKGROUND,
	VSCODE_BLUE,
	WHITE,
} from "@/utils/const";


export default makeScene2D(function* (view) {
	const log = useLogger();

	// Code Files
	const refFile = createRef<File>();

	// Table
	// const typeDescCol = 2;
	const typeDescRow = 7;
	const refTable = createRef<Table>();

	// Stack right
	const refStackLayout = createRef<Layout>();
	const refStackMainTable = createRef<Table>();

	// degree variables
	const HEX_SIZE_INT = INT_32_BYTES_SIZE_BITS * HEX_PER_BYTE;
	const refFahrValue = createRef<Txt>();
	const refCelsiusValue = createRef<Txt>();
	const refLowerValue = createRef<Txt>();
	const refUpperValue = createRef<Txt>();
	const refStepValue = createRef<Txt>();

	// Bullet List
	const refBulletList = createRef<BulletList>();

	// Progress Bar
	const refProgressBar = createRef<ProgressBar>();

	// Hex Degression
	const refHexDegressionLyt = createRef<Layout>();
	const refBitsPrefix = createRef<Txt>();
	const refHexPrefix = createRef<Txt>();
	const refHexs = createRefArray<Txt>();
	const refBits = createRefArray<Txt>();

	// Latex
	const refLatexLyt = createRef<Layout>();
	const refLatex = createRef<Latex>();
	const refLatexSecond = createRef<Latex>();

	// Table printf
	const refTablePrintf = createRef<Table>();

	// Terminal
	const { Terminal, terApi } = ConstructorTerminal({
		defaultPos: { x: view.width() / 4 + view.width() / 16, y: 0 },
		width: "30%",
		height: "90%",
	});
	yield* terApi.pushEmpty(false, 0.1);
	yield terApi.routine;

	const quarterView = view.width() / 4;
	view.add(
		<BackgroundWrapper>
			<File
				ref={refFile}
				headersWidth={"28%"}
				width={"45%"}
				height={"90%"}
				fileNames={["degrees.c"]}
				fileTypes={FileType.C}
			/>

			<Table
				ref={refTable}
				width={"40%"}
				height={"60%"}
				borderWidth={3}
				bordersColor={VSCODE_BLUE}
				columns={2}
				rows={7}
				opacity={0}
			/>

			{/* Stack */}
			<Layout
				ref={refStackLayout}
				width={"30%"}
				height={"70%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
				direction={"column"}
				gap={10}
				opacity={0}
			>
				<Txt fill={VSCODE_BLUE} text={"Stack Memory"} />
				<Rect
					width={"100%"}
					height={"100%"}
					padding={2}
					fill={VSCODE_BLUE}
				>
					<Rect
						width={"100%"}
						height={"100%"}
						fill={DEFAULT_BACKGROUND_COLOR}
						layout
						alignItems={"start"}
						justifyContent={"end"}
						direction={"column"}
						gap={10}
						paddingLeft={20}
						paddingRight={20}
					>
						<Layout
							width={"100%"}
							height={"80%"}
							direction={"column"}
							gap={10}
						>
							<Rect
								height={2}
								width={"100%"}
								fill={VSCODE_BLUE}
							/>
							<Txt fill={WHITE} text={"main()"} />
							<Rect
								width={"100%"}
								height={"100%"}
								layout
								alignItems={"center"}
								justifyContent={"center"}
							>
								<Table
									ref={refStackMainTable}
									width={"25%"}
									height={"35%"}
									bordersColor={WHITE}
									columns={3}
									rows={5}
									borderWidth={3}
								/>
							</Rect>
						</Layout>
					</Rect>
				</Rect>
			</Layout>

			{/* Hexadecimal Pop up */}
			{CenteredLayout(
				<Rect
					width={"70%"}
					height={`50%`}
					padding={4}
					fill={VSCODE_BLUE}
					shadowColor={BLACK}
					shadowBlur={50}
				>
					<Rect
						width={"100%"}
						height={`100%`}
						fill={DEFAULT_BACKGROUND_COLOR}
						padding={20}
						layout
						alignItems={"center"}
						justifyContent={"center"}
						direction={"column"}
					>
						<Layout
							height={"20%"}
							width={"100%"}
							alignContent={"center"}
							justifyContent={"start"}
						>
							<Txt fill={WHITE}>Hexadecimal</Txt>
						</Layout>

						<Layout height={"80%"} width={"100%"}>
							<Layout
								width={"31%"}
								height={"100%"}
								alignItems={"start"}
								justifyContent={"space-evenly"}
								direction={"column"}
								paddingLeft={50}
								fontSize={50}
							>
								<Layout
									width={"100%"}
									alignItems={"start"}
									justifyContent={"space-between"}
								>
									<Txt fill={WHITE}>Binary</Txt>
									<Txt fill={WHITE}>(Base 2)</Txt>
								</Layout>
								<Layout
									width={"100%"}
									alignItems={"start"}
									justifyContent={"space-between"}
								>
									<Txt fill={WHITE}>Hex</Txt>
									<Txt fill={WHITE}>(Base 16)</Txt>
								</Layout>
							</Layout>
							<Layout
								width={"69%"}
								height={"100%"}
								alignItems={"center"}
								justifyContent={"center"}
							>
								<Layout
									width={"85%"}
									height={"100%"}
									alignItems={"center"}
									justifyContent={"space-evenly"}
									direction={"column"}
								>
									<Layout
										width={"100%"}
										alignItems={"center"}
										justifyContent={"start"}
										gap={50}
										fontSize={60}
									>
										<Txt ref={refBitsPrefix} fill={WHITE}>
											0b
										</Txt>

										<Layout
											width={"100%"}
											alignItems={"center"}
											justifyContent={"center"}
											gap={20}
										>
											<Txt ref={refBits} fill={WHITE}>
												0000
											</Txt>
											<Txt ref={refBits} fill={WHITE}>
												0000
											</Txt>
											<Txt ref={refBits} fill={WHITE}>
												0000
											</Txt>
											<Txt ref={refBits} fill={WHITE}>
												0000
											</Txt>
										</Layout>
									</Layout>
									<Layout
										alignItems={"center"}
										justifyContent={"start"}
										gap={50}
										fontSize={60}
										width={"100%"}
									>
										<Txt ref={refHexPrefix} fill={WHITE}>
											0x
										</Txt>

										<Layout
											width={"100%"}
											alignItems={"center"}
											justifyContent={"space-evenly"}
											gap={40}
										>
											<Txt ref={refHexs} fill={WHITE}>
												0
											</Txt>
											<Txt ref={refHexs} fill={WHITE}>
												0
											</Txt>
											<Txt ref={refHexs} fill={WHITE}>
												0
											</Txt>
											<Txt ref={refHexs} fill={WHITE}>
												0
											</Txt>
										</Layout>
									</Layout>
								</Layout>
							</Layout>
						</Layout>
					</Rect>
				</Rect>,
				{
					ref: refHexDegressionLyt,
					position: [0, 1300],
				},
			)}

			<Layout
				position={{ x: quarterView, y: 0 }}
				width={"45%"}
				height={"100%"}
				ref={refLatexLyt}
				layout
				alignItems={"center"}
				justifyContent={"center"}
				direction={"column"}
				gap={50}
			>
				<Latex ref={refLatex} tex="" fill={WHITE} fontSize={64} />
				<Latex ref={refLatexSecond} tex="" fill={WHITE} fontSize={64} />
			</Layout>

			<Table
				position={[quarterView, 0]}
				ref={refTablePrintf}
				width={"47%"}
				height={"90%"}
				borderWidth={3}
				bordersColor={VSCODE_BLUE}
				columns={2}
				rows={7}
				opacity={0}
			/>

			{Terminal}

			<BulletList ref={refBulletList} opacity={0} />
			<ProgressBar progressTime={EXERCISE_TIME} ref={refProgressBar} />
		</BackgroundWrapper>,
	);

	yield* slideTransition(Direction.Right);
	yield* waitUntil("start");

	yield* refFile().position([-quarterView, 0], 1);

	// yield* refTable().getCell([0, 0]).fill(WHITE, 1);
	yield* all(
		refTable().insertElement(
			[0, 0],
			<Layout
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"start"}
				paddingLeft={30}
			>
				<Txt fill={WHITE} fontWeight={700} fontSize={50}>
					Type
				</Txt>
			</Layout>,
		),
		refTable().getCell([0, 0]).fill(TERMINAL_BACKGROUND, 1),
		refTable().insertElement(
			[0, 1],
			<Layout
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"start"}
				paddingLeft={30}
			>
				<Txt fill={WHITE} fontWeight={700} fontSize={50}>
					Description
				</Txt>
			</Layout>,
		),
		refTable().getCell([0, 1]).fill(TERMINAL_BACKGROUND, 1),
	);

	const elData = [
		{
			type: "char",
			description: "character - a single byte",
		},
		{
			type: "int",
			description: "integer",
		},
		{
			type: "short",
			description: "short integer",
		},
		{
			type: "long",
			description: "long integer",
		},
		{
			type: "float",
			description: "single-precision floating point",
		},
		{
			type: "double",
			description: "double-precision floating point",
		},
	];
	const cellEl: rcVec[] = [];
	const el: Node[] = [];

	for (let i = 0; i < elData.length; i++) {
		cellEl.push([(i + 1) % typeDescRow, 0]);
		cellEl.push([(i + 1) % typeDescRow, 1]);

		el.push(
			<Layout
				layout
				alignItems={"center"}
				justifyContent={"start"}
				paddingLeft={30}
				paddingTop={5}
			>
				<Code code={elData[i].type} />
			</Layout>,
		);
		el.push(
			<Layout
				layout
				alignItems={"center"}
				justifyContent={"start"}
				paddingLeft={10}
				textWrap={true}
			>
				<Txt fill={WHITE} text={elData[i].description} fontSize={32} />
			</Layout>,
		);
	}

	log.debug({
		message: "before indexes",
		object: cellEl,
	});

	const PROGRAM = [
		`#include <stdio.h>\n\n`,
		`/* print Fahrenheit-Celsius table\nfor fahr = 0, 20, ..., 300 */\n`,
		`int main() {\n\n`,
		`\tint fahr, celsius;\n`,
		`\tint lower, upper, step;\n\n`,
		`\tlower = 0;   /* lower limit of temperature scale */\n`,
		`\tupper = 300; /* upper limit */\n`,
		`\tstep = 20;   /* step size */\n\n`,
		`\tfahr = lower;\n`,
		`\twhile (fahr <= upper) {\n`,
		`\t\tcelsius = 5 * (fahr - 32) / 9;\n`,
		`\t\tprintf("%3d\\t%3d\\n", fahr, celsius);\n`,
		`\t\tfahr = fahr + step;\n`,
		`\t}\n`,
		`}\n`,
	];

	for (let i = 0; i < PROGRAM.length; i++) {
		// Creation variables
		if (i == 5) {
			// show table types
			yield* all(
				refTable().position([quarterView, 0], 1),
				refTable().opacity(1, 1),
			);

			for (let i = 0; i < el.length || i < el.length - 1; i += 2) {
				yield* all(
					refTable().insertElement(cellEl[i], el[i]),
					refTable().insertElement(cellEl[i + 1], el[i + 1]),
				);
				yield* waitUntil(`inserted-${elData[i / 2].type}`);
			}

			// put them in show
			yield* refFile().getCode().selection(lines(6, 7), 1);

			yield* waitUntil("variable-declaration");
			yield* all(
				refTable().position([0, 0], 1),
				refTable().opacity(0, 1),
			);
			yield* refFile().getCode().selection(DEFAULT, 1);
		}

		if (i == 8) {
			// explain where stack memory, heap memory, code and file come from
			// show garbage values
			yield* refFile().getCode().selection(lines(6, 7), 1);
			yield* all(
				refStackLayout().position([quarterView, 0], 1),
				refStackLayout().opacity(1, 1.5),
			);

			const fahrRandomHex = randomHexValues(4).reduce(
				(r, n) => (r += n),
				"",
			);
			yield* all(
				...refStackMainTable().insertElements(
					[
						// fahr
						[0, 0],
						[0, 1],
						[0, 2],
						// celsius
						[1, 0],
						[1, 1],
						[1, 2],
					],
					[
						// fahr
						CenteredLayout(<Code code={CODE`int`} />),
						CenteredLayout(<Txt fill={WHITE} text={`fahr`} />),
						CenteredLayout(
							<Txt
								ref={refFahrValue}
								fontSize={24}
								fill={WHITE}
								text={`0x${fahrRandomHex}`}
							/>,
							{
								textWrap: true,
							},
						),
						// celsius
						CenteredLayout(<Code code={CODE`int`} />),
						CenteredLayout(
							<Txt fontSize={40} fill={WHITE} text={`celsius`} />,
						),
						CenteredLayout(
							<Txt
								fontSize={24}
								fill={WHITE}
								ref={refCelsiusValue}
								text={`0x${randomHexValues(4).reduce((r, n) => (r += n), "")}`}
							/>,
							{
								textWrap: true,
							},
						),
					],
				),
			);

			// Hex degression
			yield* waitUntil("hex-degression");
			yield* all(
				refHexDegressionLyt().opacity(0, 0).to(1, 1),
				refHexDegressionLyt().position([0, 0], 1),
			);

			const timePrefixes = 2;
			yield* chain(
				refBitsPrefix().fill(VSCODE_BLUE, timePrefixes),
				refBitsPrefix().fill(WHITE, 0.5),
			);
			yield* waitUntil("bin-base");
			yield* chain(
				refHexPrefix().fill(VSCODE_BLUE, timePrefixes),
				refHexPrefix().fill(WHITE, 0.5),
			);
			yield* waitUntil("hex-base");

			yield* refBits[3].fill(VSCODE_BLUE, 1);
			for (let i = 1; i <= 15; i++) {
				yield* refBits[3].text(numberToStringQuartetBit(i), 0.3);
			}
			yield* refBits[3].text(numberToStringQuartetBit(0), 0.3);
			yield* refBits[3].fill(WHITE, 1);
			yield* waitUntil("bin-values");

			yield* refHexs[3].fill(VSCODE_BLUE, 1);
			for (let i = 1; i <= 15; i++) {
				yield* refHexs[3].text(numberToHex(i), 0.3);
			}
			// note: just be consistent between upper and lower case
			yield* refHexs[3].text(numberToHex(0), 0.3);
			yield* refHexs[3].fill(WHITE, 1);
			yield* waitUntil("hex-values");

			for (let i = 0; i < 4; i++) {
				yield* all(
					refBits[refBits.length - 1 - i].fill(
						getByteColorByIndexFromPalette(refBits.length - 1 - i),
						1,
					),
					refHexs[refBits.length - 1 - i].fill(
						getByteColorByIndexFromPalette(refBits.length - 1 - i),
						1,
					),
				);

				if (i == 0) {
					for (let i = 1; i <= 15; i++) {
						yield* all(
							refBits[3].text(numberToStringQuartetBit(i), 0.3),
							refHexs[3].text(numberToHex(i), 0.3),
						);
						yield* waitFor(1);
					}
					yield* waitUntil("bin-hex-association-scale");
				}
			}

			refBits[3].text(numberToStringQuartetBit(0), 0.3),
				refHexs[3].text(numberToHex(0), 0.3),
				yield* waitUntil("bin-hex-association");

			const changesTime = 1;
			const n1 = 2;
			const n2 = 7;
			const n3 = 12;
			const n4 = 15;

			// 1st
			for (let i = 0; i < 4; i++) {
				yield* all(
					refBits[3].text(numberToStringQuartetBit(n1), changesTime),
					refHexs[3].text(numberToHex(n1), changesTime),
				);
			}
			yield* waitUntil("bin-hex-first");

			// 2nd
			yield* all(
				refBits[2].text(numberToStringQuartetBit(n2), changesTime),
				refHexs[2].text(numberToHex(n2), changesTime),
			);
			yield* waitUntil("bin-hex-second");

			// 3rd
			yield* all(
				refBits[1].text(numberToStringQuartetBit(n3), changesTime),
				refHexs[1].text(numberToHex(n3), changesTime),
			);
			yield* waitUntil("bin-hex-third");

			// 4th
			yield* all(
				refBits[0].text(numberToStringQuartetBit(n4), changesTime),
				refHexs[0].text(numberToHex(n4), changesTime),
			);
			yield* waitUntil("bin-hex-fourth");

			//
			yield* waitUntil("end-hex-degression");
			yield* all(
				refHexDegressionLyt().opacity(0, 1),
				refHexDegressionLyt().position([0, 1300], 1),
			);

			yield* refFahrValue().fill(VSCODE_BLUE, 1);
			yield* refFahrValue().text(
				`${hexToNumber(`0x${fahrRandomHex}`)}`,
				1,
			);
			yield* waitUntil("variable-allocation");
			yield* refFahrValue().text(`${`0x${fahrRandomHex}`}`, 1);
			yield* refFahrValue().fill(WHITE, 1);

			// add lower, upper and step
			yield* all(
				...refStackMainTable().insertElements(
					[
						// fahr
						[2, 0],
						[2, 1],
						[2, 2],
						// celsius
						[3, 0],
						[3, 1],
						[3, 2],
						// step
						[4, 0],
						[4, 1],
						[4, 2],
					],
					[
						// lower
						CenteredLayout(<Code code={CODE`int`} />),
						CenteredLayout(<Txt fill={WHITE} text={`lower`} />),
						CenteredLayout(
							<Txt
								ref={refLowerValue}
								fontSize={24}
								fill={WHITE}
								text={`0x${randomHexValues(4).reduce((r, n) => (r += n), "")}`}
							/>,
							{
								textWrap: true,
							},
						),
						// upper
						CenteredLayout(<Code code={CODE`int`} />),
						CenteredLayout(
							<Txt fontSize={40} fill={WHITE} text={`upper`} />,
						),
						CenteredLayout(
							<Txt
								ref={refUpperValue}
								fontSize={24}
								fill={WHITE}
								text={`0x${randomHexValues(4).reduce((r, n) => (r += n), "")}`}
							/>,
							{
								textWrap: true,
							},
						),
						// step
						CenteredLayout(<Code code={CODE`int`} />),
						CenteredLayout(
							<Txt fontSize={40} fill={WHITE} text={`step`} />,
						),
						CenteredLayout(
							<Txt
								ref={refStepValue}
								fontSize={24}
								fill={WHITE}
								text={`0x${randomHexValues(4).reduce((r, n) => (r += n), "")}`}
							/>,
							{
								textWrap: true,
							},
						),
					],
				),
			);

			yield* refFile().getCode().selection(lines(9, 11), 1);
			yield* waitUntil("variable-assignment");

			// set lower, upper and step
			const lowerVal = 0;
			const upperVal = 300;
			const stepVal = 20;

			yield* refLowerValue().fill(VSCODE_BLUE, 1);
			yield* refLowerValue().text(
				`0x${numberToHex(lowerVal, HEX_SIZE_INT)}`,
				1,
			);
			yield* refLowerValue().fill(WHITE, 1);

			yield* refUpperValue().fill(VSCODE_BLUE, 1);
			yield* refUpperValue().text(
				`0x${numberToHex(upperVal, HEX_SIZE_INT)}`,
				1,
			);
			yield* refUpperValue().fill(WHITE, 1);

			yield* refStepValue().fill(VSCODE_BLUE, 1);
			yield* refStepValue().text(
				`0x${numberToHex(stepVal, HEX_SIZE_INT)}`,
				1,
			);
			yield* refStepValue().fill(WHITE, 1);

			// evidence all
			yield* all(
				refUpperValue().fill(VSCODE_BLUE, 1),
				refLowerValue().fill(VSCODE_BLUE, 1),
				refStepValue().fill(VSCODE_BLUE, 1),
			);
			// show all
			yield* all(
				refLowerValue().text(
					`0x${numberToHex(lowerVal, HEX_SIZE_INT)}`,
					1,
				),
				refUpperValue().text(
					`0x${numberToHex(upperVal, HEX_SIZE_INT)}`,
					1,
				),
				refStepValue().text(
					`0x${numberToHex(stepVal, HEX_SIZE_INT)}`,
					1,
				),
			);
			yield* all(
				refLowerValue().text(`${lowerVal}`, 1),
				refUpperValue().text(`${upperVal}`, 1),
				refStepValue().text(`${stepVal}`, 1),
			);
			// deevidence all
			yield* all(
				refUpperValue().fill(WHITE, 1),
				refLowerValue().fill(WHITE, 1),
				refStepValue().fill(WHITE, 1),
			);

			yield* waitUntil("end-assignment");
			yield* refFile().getCode().selection(DEFAULT, 1);
		}

		yield* refFile().getCodeCode().append(PROGRAM[i], 1);
		yield* waitUntil(`degree.c-line-${i}`);
	}

	// explain line by line
	// fahr = lower
	yield* refFile().getCode().selection(lines(13, 13), 1);

	yield* refFahrValue().fill(VSCODE_BLUE, 1);
	yield* refFahrValue().text(
		`0x${numberToHex(Number(refLowerValue().text()), HEX_SIZE_INT)}`,
		1,
	);
	yield* refFahrValue().text(
		hexToNumber(refFahrValue().text()).toString(),
		1,
	);

	yield* waitUntil("fahr-lower");
	yield* refFahrValue().fill(WHITE, 1);

	// while loop and fahr + step iteration
	yield* all(
		refFile()
			.getCode()
			.selection([lines(14, 14), lines(18, 18)], 1),
	);
	yield* all(refFile().getCode().selection(lines(15, 17), 1));
	yield* all(
		refFile()
			.getCode()
			.selection([lines(14, 14), lines(18, 18)], 1),
	);

	yield* waitUntil("while-loop");
	yield* all(refFile().getCode().selection(lines(15, 15), 1));

	yield* all(
		refStackLayout().position([quarterView, 1300], 1),
		refStackLayout().opacity(0, 1),
	);

	// explain truncation
	// integer truncation
	// show wrong multiplication
	const WFC = `\t\tcelsius = (fahr - 32) * (5 / 9);\n`;
	const RFC = `\t\tcelsius = 5 * (fahr - 32) / 9);\n`;

	yield* refLatex().tex("{{\\degree C}}", 1);
	yield* waitUntil("celsius");
	yield* refLatex().tex("{{\\degree C}} = {{(\\degree F - 32)}}", 1);
	yield* waitUntil("fahr");
	yield* refLatex().tex(
		"{{\\degree C}} = {{(\\degree F - 32)}} * {{\\frac{5}{9}}}",
		1,
	);
	yield* waitUntil("quotient");

	yield* refLatexSecond().tex("{{\\degree C}}", 1);
	yield* refLatexSecond().tex(
		"{{\\degree C}} = {{\\frac{5 * (\\degree F - 32)}{9}}}",
		1,
	);

	yield* waitUntil("example-1");

	yield* all(
		refLatex().tex("{{\\degree C}} = {{(0 - 32)}} * {{\\frac{5}{9}}}", 1),
		refLatexSecond().tex("{{\\degree C}} = {{\\frac{5 * (0 - 32)}{9}}}", 1),
	);
	yield* waitUntil("zero-substitution");
	yield* all(
		refLatex().tex("{{\\degree C}} = {{-32}} * {{\\frac{5}{9}}}", 1),
		refLatexSecond().tex("{{\\degree C}} = {{\\frac{5 * (-32)}{9}}}", 1),
	);
	yield* waitUntil("thirtytwo-subtraction");
	yield* all(
		refLatex().tex("{{\\degree C}} = {{-32}} * {{0.56}}", 1),
		refLatexSecond().tex("{{\\degree C}} = {{\\frac{-160}{9}}}", 1),
	);
	yield* waitUntil("five-and-fivenineth-evaluation");
	yield* all(
		refLatex().tex("{{\\degree C}} = {{-32}} * {{0}}", 1),
		refLatexSecond().tex("{{\\degree C}} = {{-17.78}}", 1),
	);
	// could only be 0 or 1
	yield* waitUntil("after-division-truncation");
	yield* all(
		refLatex().tex("{{\\degree C}} = {{0}}", 1),
		refLatexSecond().tex("{{\\degree C}} = {{-17}}", 1),
	);

	yield* waitUntil("end-degrees");

	// explain printf and formatting
	// ad table
	yield* refLatexLyt().opacity(0, 1);
	yield* refFile().getCode().selection(lines(16, 16), 1);

	yield* waitUntil("printf");

	yield* refFile()
		.getCode()
		.selection(refFile().getCode().findAllRanges(/%3d/gi), 1);
	yield* refTablePrintf().opacity(1, 1);

	yield* waitUntil("table");

	const tableSignals = refTablePrintf().insertElements(
		[
			// Headers
			[0, 0],
			[0, 1],
			// d
			[1, 0],
			[1, 1],
			// 6d
			[2, 0],
			[2, 1],
			// f
			[3, 0],
			[3, 1],
			// 6f
			[4, 0],
			[4, 1],
			// .2f
			[5, 0],
			[5, 1],
			// 6.2f
			[6, 0],
			[6, 1],
		],
		[
			<Rect
				width={"100%"}
				height={"100%"}
				fill={TERMINAL_BACKGROUND}
				layout
				alignItems={"center"}
				justifyContent={"center"}
			>
				<Txt fill={WHITE}>Sequence</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				fill={TERMINAL_BACKGROUND}
				layout
				alignItems={"center"}
				justifyContent={"center"}
			>
				<Txt fill={WHITE}>Formatting</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
			>
				<Txt fill={WHITE}>%d</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
				textWrap={true}
			>
				<Txt fontSize={32} fill={WHITE}>
					prints as decimal integer
				</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
			>
				<Txt fill={WHITE}>%6d</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
				textWrap={true}
				paddingLeft={45}
			>
				<Txt fontSize={32} fill={WHITE}>
					prints as decimal integer, at least 6 characters wide
				</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
			>
				<Txt fill={WHITE}>%f</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
				textWrap={true}
			>
				<Txt fontSize={32} fill={WHITE}>
					prints as floating point
				</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
			>
				<Txt fill={WHITE}>%6f</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
				textWrap={true}
				paddingLeft={10}
			>
				<Txt fontSize={32} fill={WHITE}>
					prints a floating point, at least 6 characters wide
				</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
			>
				<Txt fill={WHITE}>%.2f</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
				textWrap={true}
				paddingLeft={10}
			>
				<Txt fontSize={32} fill={WHITE}>
					prints a floating point, 2 characters after decimal point
				</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
			>
				<Txt fill={WHITE}>%6.2f</Txt>
			</Rect>,
			<Rect
				width={"100%"}
				height={"100%"}
				layout
				alignItems={"center"}
				justifyContent={"center"}
				textWrap={true}
				paddingLeft={10}
			>
				<Txt fontSize={32} fill={WHITE}>
					prints a floating point, at least 6 wide and 2 after decimal
					point
				</Txt>
			</Rect>,
		],
	);
	for (let i = 0; i < tableSignals.length; i += 2) {
		yield* all(tableSignals[i], tableSignals[i + 1]);
		yield* waitUntil(`table-entry-${i / 2}`);
	}

	yield* waitUntil("run-loop");
	yield* refTablePrintf().opacity(0, 1);

	// show looping
	// with output in terminal
	// with step in stack
	yield* refFile().getCode().selection(lines(13, 18), 1);
	yield* all(
		refStackLayout().position([quarterView, 0], 1),
		refStackLayout().opacity(1, 1),
	);

	// run algorithm
	yield* refFile()
		.getCodeCode()
		.replace(
			word(9, 14, "/* lower limit of temperature scale */".length),
			"",
			1,
		);
	yield* all(
		refFile().width("31%", 1),
		refFile().position([-quarterView - quarterView / 4, 0], 1),
		refStackLayout().width("27%", 1),
		refStackLayout().position([0, 0], 1),
		terApi.show(),
	);

	yield* waitUntil("comand-loop");

	yield* all(
		...terApi.push("cc ./degrees.c -o ./degree && ./degree", false, 1),
	);

	yield* waitUntil("execute-loop");

	let firstIter = true;
	let operationTime = 1;
	let operationInterTime = 0.5;
	let iterations = 0;
	while (Number(refFahrValue().text()) <= Number(refUpperValue().text())) {
		// while (fahr <= upper)
		yield* all(
			refFile().getCode().selection(lines(14, 14), operationTime),
			refFahrValue().fill(VSCODE_BLUE, operationTime),
			refUpperValue().fill(VSCODE_BLUE, operationTime),
		);
		yield* waitUntil(`while (fahr <= upper)-${iterations};`);

		yield* waitFor(operationInterTime);

		// celsius = 5 * (fahr - 32) / 9;
		yield* all(
			refFile().getCode().selection(lines(15, 15), operationTime),
			refFahrValue().fill(VSCODE_BLUE, operationTime),
			refUpperValue().fill(WHITE, operationTime),
			refCelsiusValue().fill(VSCODE_BLUE, operationTime),
		);
		yield* waitUntil(`celsius = 5 * (fahr - 32) / 9;-${iterations};`);

		yield* waitFor(operationInterTime);

		const celsius = Math.trunc(
			(5 * (Number(refFahrValue().text()) - 32)) / 9,
		);
		if (firstIter) {
			const hex = binaryToHexLabeled(
				toSignedBinary(celsius),
				HEX_SIZE_INT,
			);
			// add hex
			yield* all(refCelsiusValue().text(hex, 3));

			yield* waitUntil(`celsius-hex-${iterations};`);

			// make if number like
			yield* all(
				refCelsiusValue().text(celsius.toString(), operationTime),
			);
			firstIter = false;
		} else {
			// update number
			yield* all(
				refCelsiusValue().text(celsius.toString(), operationTime),
			);
		}

		yield* waitFor(operationInterTime);

		// printf("%3d\t%3d\n", fahr, celsius);
		yield* refFile().getCode().selection(lines(16, 16), operationTime);
		yield* waitUntil(`printf-celsius-fahr-${iterations};`);

		yield* waitFor(operationInterTime);

		yield* all(
			...terApi.push(
				`${refFahrValue().text().padStart(3, "\u2800").replace("-", "\u2014")}\u2800\u2800\u2800\u2800${refCelsiusValue().text().padStart(3, "\u2800").replace("-", "\u2014")}`,
				true,
				operationTime,
			),
		);
		yield* refCelsiusValue().fill(WHITE, operationTime);

		yield* waitFor(operationInterTime);

		// fahr = fahr + step;
		yield* refFile().getCode().selection(lines(17, 17), operationTime);
		yield* refStepValue().fill(VSCODE_BLUE, operationTime);
		yield* refFahrValue().text(
			(
				Number(refFahrValue().text()) + Number(refStepValue().text())
			).toString(),
			operationTime,
		);
		yield* waitUntil(`fahr = fahr + step-${iterations};`);

		yield* waitFor(operationInterTime);

		yield* refStepValue().fill(WHITE, operationTime);

		iterations++;
		if (iterations == 2) {
			operationTime = 0.04;
			operationInterTime = 0.01;
		}
	}

	// show variation of foor loop

	yield* waitUntil("for-loop");
	yield* all(
		// terminal
		terApi.hide(),
		// Stack
		refStackLayout().opacity(0, 2),
		refFile().position([0, 0], 2),
		refFile().width("45%", 2),
		refFile().getCode().selection(DEFAULT, 2),
		refFile()
			.getCodeCode()
			.replace(
				lines(9, 9),
				" lower = 0;   /* lower limit of temperature scale */\n",
				0.001,
			),
	);

	yield* waitUntil("for-loop-0");

	yield* refFile()
		.getCode()
		.selection([lines(14, 14), lines(18, 18)], 1);
	yield* refFile()
		.getCodeCode()
		.replace(
			lines(14, 14),
			" for (fahr = lower; fahr <= upper; fahr = fahr + step) {\n",
			1,
		);

	yield* waitUntil("for-loop-1");
	// explain expressions
	yield* all(
		refFile()
			.getCode()
			.selection(
				refFile()
					.getCode()
					.findAllRanges(/fahr = lower/gi),
				3,
			),
		chain(
			waitFor(3),
			refFile().getCodeCode().replace(lines(13, 13), "\n", 1),
		),
	);

	yield* waitUntil("for-loop-2");

	yield* refFile()
		.getCode()
		.selection(
			refFile()
				.getCode()
				.findAllRanges(/fahr <= upper/gi),
			2,
		);

	yield* waitUntil("for-loop-3");

	yield* all(
		refFile()
			.getCode()
			.selection(
				refFile()
					.getCode()
					.findAllRanges(/fahr = fahr \+ step/gi),
				3,
			),
		chain(
			waitFor(3),
			refFile().getCodeCode().replace(lines(17, 17), "\n", 1),
		),
	);
	// show lean for loop
	yield* waitUntil("lean-loop");

	yield* refFile()
		.getCode()
		.selection([lines(15, 15), lines(16, 16)], 2);
	yield* refFile()
		.getCodeCode()
		.replace(word(16, 29, "celsius".length), `5 * (fahr - 32) / 9`, 1);
	yield* refFile().getCodeCode().remove(lines(15, 15), 1);

	yield* refFile()
		.getCode()
		.selection([lines(14, 17)], 1);

	yield* all(
		refFile()
			.getCodeCode()
			.remove(word(14, 55, 1), 1),
		refFile()
			.getCodeCode()
			.remove(word(17, 1, 1), 1),
	);

	yield* refFile().getCode().selection(DEFAULT, 1);

	yield* all(
		refFile()
			.getCodeCode()
			.remove(word(6, 9, ", celsius".length), 1),
		refFile().getCodeCode().remove(lines(13), 1),
		refFile().getCodeCode().remove(lines(16), 1),
		refFile().getCodeCode().remove(lines(17), 1),
	);

	//
	yield* waitUntil("exercises");
	yield* refFile().opacity(0, 1);
	yield* refBulletList().opacity(1, 1);
	const exercises = [
		"Modify the temperature conversion program to print a heading above the table",
		"Write a program to print the corresponding Celsius to Fahrenheit table",
		"Modify the temperature conversion program to print the table in reverse order, that is, from 300 degrees to 0.",
	];
	yield* all(
		chain(
			...exercises.map((e) => refBulletList().add_bullet(e, 1)),
			waitFor(4),
		),
		refProgressBar().runBar(),
	);
});
