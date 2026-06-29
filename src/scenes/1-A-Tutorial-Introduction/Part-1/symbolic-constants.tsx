import { Latex, Layout, lines, makeScene2D, word } from "@motion-canvas/2d";
import {
	DEFAULT,
	Direction,
	all,
	chain,
	createRef,
	slideTransition,
	waitFor,
	waitUntil,
} from "@motion-canvas/core";

import { BackgroundWrapper } from "@/layout/background";

import { File } from "@/components/File";

import { WHITE } from "@/utils/const";

export default makeScene2D(function* (view) {
	// file
	const refFile = createRef<File>();

	// Latex
	const refLatex = createRef<Latex>();

	// add element to the scene
	const quarterView = view.width() / 4;
	view.add(
		<BackgroundWrapper>
			<File
				height={"90%"}
				width={"45%"}
				ref={refFile}
				fileNames={["degrees.c"]}
			/>

			<Layout
				height={"90%"}
				width={"45%"}
				position={{ x: quarterView, y: 0 }}
				layout
				alignItems={"center"}
				justifyContent={"center"}
			>
				<Latex ref={refLatex} tex="" fill={WHITE} />
			</Layout>
		</BackgroundWrapper>,
	);

	// Transition
	yield* slideTransition(Direction.Right);
	yield* waitUntil("start");

	const PROGRAM = [
		`#include <stdio.h>\n\n\n\n`,
		`/* print Fahrenheit-Celsius table\nfor fahr = 0, 20, ..., 300 */\n`,
		`int main() {\n\n`,
		`\tint fahr;\n`,
		`\tint lower, upper, step;\n\n`,
		`\tlower = 0;   /* lower limit of temperature scale */\n`,
		`\tupper = 300; /* upper limit */\n`,
		`\tstep = 20;   /* step size */\n\n`,
		`\tfor (fahr = lower; fahr <= upper; fahr = fahr + step) {\n`,
		`\t\tprintf("%3d\\t%3d\\n", fahr, 5 * (fahr - 32) / 9);\n`,
		`\t}\n`,
		`}\n`,
	];

	for (let i = 0; i < PROGRAM.length; i++) {
		yield* refFile().getCodeCode().append(PROGRAM[i], 0.2);
	}

	// make code slim by leaving only fahr
	yield* all(
		refFile()
			.getCode()
			.selection(
				refFile()
					.getCode()
					.findAllRanges(/lower = 0;|fahr = lower;/gi),
				1,
			),
		chain(
			waitFor(1),
			refFile()
				.getCodeCode()
				.replace(word(15, 13, "lower;".length), "0;   ", 1),
			refFile().getCodeCode().replace(lines(11, 11), "\n", 1),
		),
	);
	yield* waitUntil("lower-clean");

	yield* all(
		refFile()
			.getCode()
			.selection(
				refFile()
					.getCode()
					.findAllRanges(/upper = 300;| fahr <= upper;/gi),
				1,
			),
		chain(
			waitFor(1),
			refFile()
				.getCodeCode()
				.replace(word(15, 27, "upper;".length), "300; ", 1),
			refFile().getCodeCode().replace(lines(12, 12), "\n", 1),
		),
	);
	yield* waitUntil("upper-clean");

	yield* all(
		refFile()
			.getCode()
			.selection(
				refFile()
					.getCode()
					.findAllRanges(/step = 20;|fahr = fahr \+ step/gi),
				1,
			),
		chain(
			waitFor(1),
			refFile()
				.getCodeCode()
				.replace(word(15, 47, "step".length), "20  ", 1),
			refFile().getCodeCode().replace(lines(13, 13), "\n", 1),
		),
	);
	yield* waitUntil("step-clean");
	yield* refFile().getCode().selection(DEFAULT, 1);

	// spaces
	yield* all(
		refFile()
			.getCodeCode()
			.remove(word(15, 15, 3), 1),
		refFile()
			.getCodeCode()
			.remove(word(15, 31, 1), 1),
		refFile()
			.getCodeCode()
			.remove(word(15, 49, 2), 1),
		refFile().getCodeCode().remove(lines(9, 13), 1),
	);

	yield* waitUntil("clean-variables");

	// hardcoded number no good
	// add symbolic name and symbolic constant
	// explain name / replacement list

	yield* all(
		refFile()
			.getCode()
			.selection(
				refFile()
					.getCode()
					.findAllRanges(/= 0;|<= 300;|\+ 20/gi),
				1,
			),
	);

	yield* waitUntil("hardcoded-variables");

	yield* all(
		refFile()
			.getCode()
			.selection(
				refFile()
					.getCode()
					.findAllRanges(/= 0;|<= 300;|\+ 20/gi),
				1,
			),
		refFile().getCode().selection(lines(2, 2), 1),
	);

	// LOWER
	yield* chain(
		refFile()
			.getCodeCode()
			.replace(word(2, 0, 1), "#define \n", 1),
		refFile()
			.getCodeCode()
			.replace(word(2, "#define ".length, 1), "LOWER \n", 1),
		refFile()
			.getCodeCode()
			.replace(word(2, "#define ".length + "LOWER ".length, 1), "0\n", 1),
	);
	yield* chain(
		refFile()
			.getCode()
			.selection(word(10, 13, 1), 1),
		refFile()
			.getCode()
			.selection(word(10, 13, 5), 1),
		refFile()
			.getCodeCode()
			.replace(word(10, 13, 1), "LOWER", 1),
	);
	yield* waitUntil("LOWER");

	// UPPER
	yield* all(
		refFile().getCode().selection(lines(3, 3), 2),
		refFile()
			.getCodeCode()
			.replace(word(3, 0, 1), "#define UPPER 300\n\n", 2),
	);

	yield* chain(
		refFile()
			.getCode()
			.selection(word(11, 28, 5), 2),
		refFile()
			.getCodeCode()
			.replace(word(11, 28, 5), "UPPER; ", 1),
	);
	yield* waitUntil("UPPER");

	// STEP
	yield* all(
		refFile().getCode().selection(lines(4, 4), 2),
		refFile()
			.getCodeCode()
			.replace(word(4, 0, 1), "#define STEP 20\n\n", 2),
	);
	yield* chain(
		refFile()
			.getCode()
			.selection(word(12, 48, 5), 2),
		refFile()
			.getCodeCode()
			.replace(word(12, 48, 5), " STEP) ", 1),
	);
	yield* waitUntil("STEP");

	yield* refFile().getCode().selection(DEFAULT, 2);

	// define the one we will use
	yield* waitUntil("defined-macros");

	yield* refFile().position([-quarterView, 0], 1);
	yield* refFile().getCode().selection(lines(2, 4), 2);
	yield* refLatex().tex("{{\\text{\\#define}}}", 5);
	yield* refLatex().tex("{{\\text{\\#define}}}\\ \\ \\ {{name}}", 5);
	yield* refLatex().tex(
		"{{\\text{\\#define}}}\\ \\ \\ {{\\text{name}}}\\ \\ \\ {{\\text{definition}}}",
		5,
	);

	// add any extra info: no semicolon, all uperrcase, meaning
	yield* waitUntil("define-syntax");
});
