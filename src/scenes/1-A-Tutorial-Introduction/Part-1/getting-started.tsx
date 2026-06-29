import {
	makeScene2D,
	Layout,
	Txt,
	Rect,
	CubicBezier,
	Gradient,
	word,
	lines,
} from "@motion-canvas/2d";
import {
	DEFAULT,
	Direction,
	SimpleSignal,
	all,
	any,
	chain,
	createRef,
	createRefArray,
	createSignal,
	easeOutSine,
	slideTransition,
	waitFor,
	waitUntil,
} from "@motion-canvas/core";

import { BackgroundWrapper } from "@/layout/background";

import { randomNumber } from "@/utils/math";
import {
	EXERCISE_TIME,
	ACCENT,
	COLOR_PALETTE_DISTINCT_FOUR,
	BYTE_SIZE_BITS,
	CHAR_NUL,
	WHITE,
} from "@/utils/const";
import {
	numberToBitsString,
	charToStringBits,
	stringBitsToChar,
} from "@/utils/bits";
import { charToBit, utf8ToBits } from "@/utils/ascii";
import { getByteColorByIndexFromPalette } from "@/utils/bytes";

import { ConstructorTerminal } from "@/components/Terminal";
import { File, FileType } from "@/components/File";
import { BulletList } from "@/components/BulletList";
import { ProgressBar } from "@/components/ProgressBar";

const UTF8_SFWS = [0b11110000, 0b10011111, 0b10011000, 0b10001110];

const N_BITS = 170;
const METADATA_BITS = 64;
const N_BYTES = 68;

// debug
function switchBitsToChar(bytes: SimpleSignal<string, void>[]) {
	let changes = [];
	for (let i = 0; i < bytes.length; i++) {
		changes.push(bytes[i](stringBitsToChar(bytes[i]()), 1));
	}
	return changes;
}

export default makeScene2D(function* (view) {
	// File
	const fRECT = createRef<File>();
	const refFileLyt = createRef<Layout>();
	const bRECT = createRef<Rect>();
	// const fRECT = createRef<Rect>();
	const sigBITS = Array.from({ length: N_BITS }, (_, idx) => {
		return idx > METADATA_BITS ? 0 : Math.random() < 0.5 ? 0 : 1;
	});
	const refBITS = createRefArray<Txt>();

	// Paragraph
	const refParagraphLyt = createRef<Layout>();
	const sigTitle = createSignal("Title");
	const sigPragagraph = createSignal("A test paragraph");
	const showParagraph = () => [
		refParagraphLyt().position([quarterView, 0], 1),
		refParagraphLyt().opacity(1, 1),
	];
	const hideParagraph = () => [
		refParagraphLyt().position([quarterView - 50, 0], 1),
		refParagraphLyt().opacity(0, 1),
	];

	// Bytes, byte: smallest addressable unit
	const refBytesLyt = createRef<Layout>();
	const sigBytes = Array.from(
		{ length: N_BYTES },
		() => createSignal("00000000")
	);
	const refBytes = createRefArray<Txt>();

	// Arrow
	const bezierArrow = createRef<CubicBezier>();

	// Terminal
	const { Terminal, terApi } = ConstructorTerminal({});
	yield terApi.routine;

	// Bullet List
	const refBulletList = createRef<BulletList>();

	// Progress Bar
	const refProgressBar = createRef<ProgressBar>();

	const quarterView = view.width() / 4;
	view.add(
		<BackgroundWrapper>
			<Layout ref={refFileLyt}>
				{/* Bits */}
				<Rect
					ref={bRECT}
					width={"45%"}
					height={"100%"}
					padding={50}
					wrap={"wrap"}
					layout
				>
					{sigBITS.map((b) => (
						<Txt
							// you cannot assign multiple references to one element, thus restricts your moves
							// ref={b == 1 ? onesRefs : zerosRefs}
							ref={refBITS}
							fill={WHITE}
							fontSize={90}
						>{`${b}`}</Txt>
					))}
				</Rect>

				{/* File */}
				<File
					ref={fRECT}
					fileNames={["hello.c"]}
					fileTypes={FileType.C}
					width={"45%"}
					height={"90%"}
					headersWidth={"20%"}
					opacity={0}
				/>
			</Layout>

			{/* Right most paragraph */}
			<Layout height={"100%"} ref={refParagraphLyt} opacity={0}>
				<Rect
					height={"100%"}
					width={"45%"}
					layout
					alignItems={"start"}
					justifyContent={"center"}
					direction={"column"}
					wrap={"wrap"}
				>
					<Txt
						// Arrow function needed for signal update
						text={() => `${sigTitle()}`}
						fill={ACCENT}
						fontWeight={700}
						fontFamily={"Serif"}
						fontSize={100}
					></Txt>
					<Txt
						text={() => `${sigPragagraph()}`}
						fill={WHITE}
						fontSize={49}
						textWrap={true}
					></Txt>
				</Rect>
			</Layout>

			{/* Right most bytes */}
			<Layout
				height={"100%"}
				ref={refBytesLyt}
				x={quarterView}
				opacity={0}
			>
				<Rect
					height={`100%`}
					width={"45%"}
					layout
					direction={"row"}
					alignItems={"center"}
					justifyContent={"center"}
					wrap={"wrap"}
					gap={21}
					paddingTop={50}
					paddingBottom={50}
				>
					{sigBytes.map((byte, idx) => (
						<Txt
							ref={refBytes}
							text={() => byte()} // Display full byte
							fill={getByteColorByIndexFromPalette(idx)}
							fontSize={32}
							letterSpacing={5} // Small space between bits
						/>
					))}
				</Rect>
			</Layout>

			{/* Line to callback bytes */}
			<CubicBezier
				ref={bezierArrow}
				lineWidth={12}
				// hows gradient calculated?
				stroke={
					new Gradient({
						type: "linear",
						from: -100,
						to: 100,
						stops: COLOR_PALETTE_DISTINCT_FOUR.map((color, i) => ({
							color,
							offset: i / (COLOR_PALETTE_DISTINCT_FOUR.length - 1),
						})),
					})
				}
				p0={[-90, 250]}
				p1={[35, 250]}
				p2={[-90, -50]}
				p3={[35, -50]}
				arrowSize={32}
				endArrow
				end={0}
			/>

			{/* Injected */}
			{Terminal}

			<BulletList ref={refBulletList} opacity={0} />
			<ProgressBar progressTime={EXERCISE_TIME} ref={refProgressBar} />
		</BackgroundWrapper>,
	);

	// Transition
	yield* slideTransition(Direction.Right);

	yield* waitUntil("start");

	yield* all(
		refFileLyt().position([-quarterView, 0], 1),
		...showParagraph(),
		sigTitle("File", 0.01),
		sigPragagraph(
			"A file is a named collection of related data that appears to the user as a single, contiguous block of information and that is retained in storage",
			0.01,
		),
	);

	yield* waitUntil("file");

	// const PRG = `#include <stdio.h>\n\nint main() {\n\tprintf("Hello World!\\n")\n}\n`;
	// const PRG2 = `# include <stdio.h>\n\nint main() {\n\tprintf("gm!\\n")\n}\n`;
	// yield* refFile().next_file();
	// yield* refFile().getCode()(PRG2, 1);
	// yield* refFile().previous_file();
	// yield* refFile().getCode()(PRG, 1);
	// // yield* fRECT().getCode()(PRG, 1);
	// yield* refFile().next_file();

	// Conditions slows down and makes them appear one after the other? May need: How to prevent it?
	// null is long to handle for motion canvas, to improve speed filter out elements you do not wish to use
	yield* all(
		// ...refBITS.map((r) => (r.text() == "1" ? r.opacity(0.3, 0.05) : null)), // one after the other
		...refBITS
			.filter((r) => r.text() === "1")
			.map((r) => r.opacity(0.3, 0.3)), // all together
	);

	yield* waitUntil("zeros");
	yield* all(
		...refBITS
			.filter((r) => r.text() === "1")
			.map((r) => r.opacity(1, 0.3)),
	);

	yield* all(
		...refBITS
			.filter((r) => r.text() === "0")
			.map((r) => r.opacity(0.3, 0.3)),
	);
	yield* waitUntil("ones");
	yield* all(
		...refBITS
			.filter((r) => r.text() === "0")
			.map((r) => r.opacity(1, 0.3)),
	);

	yield* all(...hideParagraph());

	yield* all(
		...refBITS
			.filter((_, index) => index > METADATA_BITS)
			.map((r) => r.opacity(0.3, 0.3)),
		...showParagraph(),
		sigTitle("Metadata", 0.01),
		sigPragagraph(
			"Data about data (e.g. type of file, location on the HDD, size, ...)",
			0.01,
		),
	);
	yield* waitUntil("metadata");
	yield* all(
		...refBITS
			.filter((_, index) => index > METADATA_BITS)
			.map((r) => r.opacity(1, 0.3)),
	);
	yield* all(...hideParagraph());

	yield* all(
		...refBITS
			.filter((_, index) => index <= METADATA_BITS)
			.map((r) => r.opacity(0.3, 0.3)),
		...showParagraph(),
		sigTitle("Stream", 0.01),
		sigPragagraph(
			"A stream is an interface (simple and defined communication method) for triggering input/output flow of data, from/to anything that can be a source/destination to that input/output data, hiding the low-level implementation details",
			0.01,
		),
	);
	yield* waitUntil("stream");

	yield* all(...hideParagraph());
	yield* all(
		...showParagraph(),
		sigTitle("Stream in C", 0.01),
		sigPragagraph(
			"A stream is a flow of data to which the actual input or output is mapped.",
			0.01,
		),
	);

	yield* waitUntil("stream in c");

	for (let i = 0; i < N_BITS - METADATA_BITS; i += BYTE_SIZE_BITS) {
		yield* all(
			...refBITS
				.filter(
					(_, index) =>
						index > METADATA_BITS &&
						index - METADATA_BITS - i > 0 &&
						index - METADATA_BITS - i <= BYTE_SIZE_BITS,
				)
				.map((r) => r.fill(getByteColorByIndexFromPalette(i / 8), 0.3)),
		);
		yield* waitFor(0.1);
	}
	yield* waitUntil("bytes");

	// Hide paragraph
	yield* all(...hideParagraph());

	yield* waitUntil("arrow");
	// Bring up arrow
	yield* bezierArrow().end(1, 2);

	// Bring up bits
	yield* all(
		refBytesLyt().y(50, 0).to(0, 0.5),
		refBytesLyt().opacity(1, 0.4),
	);
	yield* bezierArrow().start(1, 2);

	yield* waitUntil("moveBytes");
	yield* all(...refBITS.map((r) => r.opacity(0, randomNumber(0.1, 0.5))));
	yield* all(bRECT().opacity(0, 1), fRECT().opacity(1, 0.5));
	// make bytes white??maybe not

	// ADD PEPE
	// Make the first bit change based on the first character, make example with
	// a -> b -> #
	// while changing first stream bit
	// Quick example with utf8
	yield* all(
		fRECT().getCodeCode().insert([0, 0], "a", 1),
		refBytes[0].fill(WHITE, 1),
		sigBytes[0](`${charToStringBits("a")}`, 1, easeOutSine),
	);

	yield* waitUntil("a");

	// Move first bit to number
	yield* sigBytes[0](
		// \u2800 is spacing
		`\u2800\u2800\u2800${charToBit("a")}\u2800\u2800\u2800`,
		1,
		easeOutSine,
	);
	yield* waitUntil("toNumber");

	yield* sigBytes[0](`${charToStringBits("a")}`, 1, easeOutSine);
	yield* waitUntil("toBinary");

	yield* all(
		fRECT()
			.getCodeCode()
			.replace(word(0, 0, 1), "b", 1),
		sigBytes[0](`${charToStringBits("b")}`, 1, easeOutSine),
	);

	yield* waitUntil("b");

	yield* all(
		fRECT()
			.getCodeCode()
			.replace(word(0, 0, 1), "😎", 1),
		...utf8ToBits("😎").map((_, i) => refBytes[i].fill(WHITE, 1)),
		...utf8ToBits("😎").map((b, i) =>
			sigBytes[i](`${numberToBitsString(b)}`, 1),
		),
	);

	yield* waitUntil("utf8");

	yield* all(
		fRECT()
			.getCodeCode()
			.replace(word(0, 0, 4), "#", 1),

		...UTF8_SFWS.map((_, i) =>
			refBytes[i + 1].fill(getByteColorByIndexFromPalette(i + 1), 1),
		),

		...UTF8_SFWS.map((_, i) =>
			i == 0
				? sigBytes[i](`${charToStringBits("#")}`, 1)
				: sigBytes[i](`${numberToBitsString(CHAR_NUL)}`, 1),
		),
	);

	yield* waitUntil("#");

	const FIRST_LINE = "include <stdio.h>\n";
	let PACEs = 0.25;

	for (let i = 0; i < FIRST_LINE.length; i++) {
		let char = FIRST_LINE[i];

		yield* all(
			fRECT().getCodeCode().append(char, PACEs),
			sigBytes[i + 1](charToStringBits(char), PACEs),
			refBytes[i + 1].fill(WHITE, PACEs),
			refBytes[i].fill(getByteColorByIndexFromPalette(i), PACEs),
		);
	}

	yield* waitUntil("hello word program first line");

	const REST_PROGRAM = `\nint main() {\n\tprintf("Hello World!\\n")\n}\n`;
	PACEs = 0.05;
	let escapeChars = 0;
	for (let i = 0; i < REST_PROGRAM.length; i++) {
		let char = REST_PROGRAM[i];

		if (char == "\\" && REST_PROGRAM[i + 1] == "n") {
			yield* all(
				fRECT().getCodeCode().append("\\n", PACEs),
				sigBytes[FIRST_LINE.length + i - escapeChars](
					charToStringBits("\n"),
					PACEs,
				),
				refBytes[FIRST_LINE.length + i - escapeChars].fill(
					WHITE,
					PACEs,
				),
				refBytes[FIRST_LINE.length + i - 1 - escapeChars].fill(
					getByteColorByIndexFromPalette(i + 1 - escapeChars),
					PACEs,
				),
			);

			i++;
			escapeChars++;
			continue;
		}

		yield* all(
			fRECT().getCodeCode().append(char, PACEs),
			sigBytes[FIRST_LINE.length + i - escapeChars](
				charToStringBits(char),
				PACEs,
			),
			refBytes[FIRST_LINE.length + i - escapeChars].fill(WHITE, PACEs),
			refBytes[FIRST_LINE.length + i - 1 - escapeChars].fill(
				getByteColorByIndexFromPalette(i + 1 - escapeChars),
				PACEs,
			),
		);
	}

	yield* waitUntil("hello word program completed");

	// compile and run program
	yield* all(terApi.show(), terApi.position(0, 1000, 0.5).to([0, 0], 0.5));
	yield* all(...terApi.pushEmpty());
	yield* all(...terApi.push("cc ./hello.c -o ./hello"));
	yield* all(...terApi.push("./hello"));
	yield* all(...terApi.push("Hello World!", true));
	yield* all(...terApi.pushEmpty());

	yield* waitUntil("compilation-and-run");
	// change hello world to "main"
	yield* all(terApi.hide(), terApi.position(0, 1000, 1));

	PACEs = 1;
	const lastAccentBit = FIRST_LINE.length + REST_PROGRAM.length - 2;
	const oldStr = "Hello World!";
	const newStr = "main";
	const NEW_REST_PROGRAM = REST_PROGRAM.replace(oldStr, newStr);
	const changeIdx =
		FIRST_LINE.length + NEW_REST_PROGRAM.indexOf(`"${newStr}`) + 1;
	yield* all(
		// change code text
		fRECT()
			.getCodeCode()
			.replace(word(3, 9, 12), "main", PACEs),
		// bits
		// change last bit to its color
		refBytes[lastAccentBit].fill(getByteColorByIndexFromPalette(lastAccentBit), PACEs),
		// make main bits white and correct value
		refBytes[changeIdx].fill(WHITE, PACEs), // white
		sigBytes[changeIdx](charToStringBits("m"), PACEs), // chnage bit
		refBytes[changeIdx + 1].fill(WHITE, PACEs), // white
		sigBytes[changeIdx + 1](charToStringBits("a"), PACEs), // chnage bit
		refBytes[changeIdx + 2].fill(WHITE, PACEs), // white
		sigBytes[changeIdx + 2](charToStringBits("i"), PACEs), // chnage bit
		refBytes[changeIdx + 3].fill(WHITE, PACEs), // white
		sigBytes[changeIdx + 3](charToStringBits("n"), PACEs), // chnage bit
	);

	yield* waitUntil("swapped-main");

	let charsDifference = oldStr.length - newStr.length;
	yield* all(
		refBytes[changeIdx + 4].fill(WHITE, PACEs),
		refBytes[changeIdx + 4 + charsDifference].fill(WHITE, PACEs),
		refBytes[changeIdx + 3].fill(getByteColorByIndexFromPalette(changeIdx + 3), PACEs),
		refBytes[changeIdx + 2].fill(getByteColorByIndexFromPalette(changeIdx + 2), PACEs),
		refBytes[changeIdx + 1].fill(getByteColorByIndexFromPalette(changeIdx + 1), PACEs),
		refBytes[changeIdx].fill(getByteColorByIndexFromPalette(changeIdx), PACEs),
	);

	yield* waitUntil("highlighting-cascade");

	// make cascade changes
	for (let i = changeIdx + 4; i <= lastAccentBit; i++) {
		if (i == lastAccentBit) {
			yield* all(
				sigBytes[i](sigBytes[i + charsDifference](), PACEs), // change bit

				refBytes[i + charsDifference].fill(getByteColorByIndexFromPalette(i), PACEs), // old color
				refBytes[i].fill(getByteColorByIndexFromPalette(i), PACEs), // old color
			);
		} else {
			yield* all(
				sigBytes[i](sigBytes[i + charsDifference](), PACEs), // change bit

				refBytes[i + charsDifference].fill(getByteColorByIndexFromPalette(i), PACEs), // old color
				refBytes[i].fill(getByteColorByIndexFromPalette(i), PACEs), // old color

				refBytes[i + charsDifference + 1].fill(WHITE, PACEs), // next white
				refBytes[i + 1].fill(WHITE, PACEs), // next white
			);
		}

		if (i == lastAccentBit) {
			yield* all(
				refBytes[i + charsDifference + 1].fill(
					getByteColorByIndexFromPalette(i + charsDifference + 1),
					PACEs,
				),
				refBytes[i + 1].fill(getByteColorByIndexFromPalette(i + 1), PACEs), // next white
			);
		}
	}

	yield* waitUntil("string-change");

	// compare main word bits to the function name bits

	const mainFuncIdx = FIRST_LINE.length + NEW_REST_PROGRAM.indexOf(`main`);
	const mainStringIdx =
		FIRST_LINE.length + NEW_REST_PROGRAM.indexOf(`"main`) + 1;
	const mainLength = "main".length;

	// show also on code

	for (let i = 0; i < mainLength; i++) {
		yield fRECT()
			.getCode()
			.selection(fRECT().getCode().findAllRanges(/main/gi), 0.6);
		yield* all(
			refBytes[mainFuncIdx + i].fill(WHITE, PACEs),
			refBytes[mainStringIdx + i].fill(WHITE, PACEs),
		);
	}

	// yield* all(...switchBitsToChar());

	yield* waitUntil("main-similarity");
	yield* fRECT().getCode().selection(DEFAULT, 0.6);
	// make bits disappear
	yield* any(...refBytes.map((b) => b.opacity(0, randomNumber(1, 3))));
	// bring file on top of the screen
	yield* refFileLyt().position(DEFAULT, 2);

	// Talk about special sequences // ...more pieces
	yield* waitUntil("special-sequences");

	// reset main to Hello World!

	yield* fRECT()
		.getCodeCode()
		.replace(word(3, 9, 4), "Hello World!", PACEs);

	yield* fRECT()
		.getCode()
		.selection(
			fRECT()
				.getCode()
				.findAllRanges(/#include <stdio.h>/gi),
			1,
		);
	yield* waitUntil("hl #include <stdio.h>");
	yield* fRECT().getCode().selection(DEFAULT, 0.6);

	yield* fRECT()
		.getCode()
		.selection(
			fRECT()
				.getCode()
				.findAllRanges(/#include/gi),
			1,
		);
	yield* waitUntil("hl #include");
	yield* fRECT().getCode().selection(DEFAULT, 0.6);

	yield* fRECT()
		.getCode()
		.selection(
			fRECT()
				.getCode()
				.findAllRanges(/<stdio.h>/gi),
			1,
		);
	yield* waitUntil("hl <stdio.h>");
	yield* fRECT().getCode().selection(DEFAULT, 0.6);

	yield* fRECT()
		.getCodeCode()
		.replace(word(0, 9, 9), `"user_defined.h"`, 1);
	yield* fRECT()
		.getCode()
		.selection(
			fRECT()
				.getCode()
				.findAllRanges(/"user_defined.h"/gi),
			1,
		);
	yield* waitUntil("hl user_defined");
	yield* fRECT().getCode().selection(DEFAULT, 0.6);

	yield* waitUntil("restored stdio");
	yield* fRECT()
		.getCodeCode()
		.replace(word(0, 9, `"user_defined.h"`.length), `<stdio.h>`, 1);
	yield* fRECT().getCode().selection(DEFAULT, 0.6);

	yield* fRECT()
		.getCode()
		.selection(fRECT().getCode().findAllRanges(/int /gi), 1);
	yield* fRECT().getCode().selection(DEFAULT, 0.6);

	yield* fRECT()
		.getCode()
		.selection(fRECT().getCode().findAllRanges(/ main/gi), 1);
	yield* fRECT().getCode().selection(DEFAULT, 0.6);

	yield* fRECT()
		.getCode()
		.selection(fRECT().getCode().findAllRanges(/\(\)/g), 1);
	yield* fRECT().getCode().selection(DEFAULT, 0.6);

	yield* waitUntil("single sequences");

	// show spaces
	yield* fRECT().getCode().selection(lines(2), 1);

	yield* fRECT()
		.getCodeCode()
		.replace(word(2, 3, 1), `         `, 1);
	yield* fRECT()
		.getCodeCode()
		.replace(word(2, 17, 1), `         )`, 1);
	yield* fRECT()
		.getCodeCode()
		.replace(word(2, 27, 1), `          `, 1);

	yield* waitUntil("spaces");
	//

	yield* fRECT()
		.getCode()
		.selection(fRECT().getCode().findAllRanges(/[{}]/g), 1);

	yield* waitUntil("brackets");

	yield* fRECT()
		.getCode()
		.selection(
			fRECT()
				.getCode()
				.findAllRanges(/\{([^{}]*)\}/g),
			1,
		);
	yield* fRECT()
		.getCodeCode()
		.replace(
			word(3, 1, `printf("Hello World!\\n)`.length),
			`// ... any statement and expression here ...`,
			1,
		);
	yield* waitUntil("all-inside-brackets");

	// add exercises to the screen
	// could be abstracted into reusable function as exercises showcase repeeats each chapter
	yield* fRECT().getCode().selection(DEFAULT, 0.6);
	yield* waitUntil("exercises");
	yield* all(refFileLyt().position([0, 1000], 1), refFileLyt().opacity(0, 1));

	yield* refBulletList().opacity(1, 1);

	const exercises = [
		"Run the `Hello, World!` program on your system. Experiment with leaving out parts of the program, to see what error messages you get.",
		"Experiment to find out what happens when prints's argument string contains `c`, where `c` is some character not listed above.",
	];
	yield* chain(...exercises.map((e) => refBulletList().add_bullet(e, 2)));

	yield* refProgressBar().runBar();

	yield* waitUntil("end-getting-started");
});
