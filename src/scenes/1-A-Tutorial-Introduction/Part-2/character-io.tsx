import { Txt, makeScene2D } from "@motion-canvas/2d";
import {
	Direction,
	all,
	chain,
	createRef,
	slideTransition,
	waitUntil,
} from "@motion-canvas/core";

import { BackgroundWrapper } from "@/layout/background";
import { BulletList } from "@/components/BulletList";
import { ProgressBar } from "@/components/ProgressBar";
import { EXERCISE_TIME } from "@/utils/const";

export default makeScene2D(function* (view) {
	// to animate we need a reference to the object

	// Bullet List
	const refBulletList = createRef<BulletList>();
	// Progress Bar
	const refProgressBar = createRef<ProgressBar>();

	// add element to the scene
	view.add(
		<BackgroundWrapper>
			{/* <Txt>Here</Txt> */}

			<BulletList
				pointsSize={18}
				fontsSize={44}
				ref={refBulletList}
				opacity={0}
			/>
			<ProgressBar progressTime={EXERCISE_TIME} ref={refProgressBar} />
		</BackgroundWrapper>,
	);

	// Transition
	yield* slideTransition(Direction.Right);
	yield* waitUntil("start");

	// Exercises
	const exercisesOne = [
		//
		"Verify that the expression is `getchar() != EOF` 0 or 1.",
		"Write a program to print the value of EOF.",
		"Write a program to count blanks, tabs, and newlines.",
		"Write a program to copy its input to its output, replacing each string of one or more blanks by a single blank.",
	];
	yield* refBulletList().opacity(1, 1);
	yield* chain(...exercisesOne.map((e) => refBulletList().add_bullet(e, 1)));
	yield* refProgressBar().runBar();

	yield* all(refBulletList().opacity(0, 0.5));
	refBulletList().clear_bullets();
	yield* refProgressBar().resetBar();
	const exercisesTwo = [
		//
		"Write a program to copy its input to its output, replacing each tab by `\t`, each backspace by `\b`, and each backslash by `\\`. This makes tabs and backspaces visible in an unambiguous way.",
		"How would you test the word count program? What kinds of input are most likely to uncover bugs if there are any?",
		"Write a program that prints its input one word per line.",
	];
	yield* refBulletList().opacity(1, 0.5);
	yield* chain(...exercisesTwo.map((e) => refBulletList().add_bullet(e, 1)));
	refProgressBar().changeProgressTime(EXERCISE_TIME / 4);
	yield* refProgressBar().runBar();

	yield* waitUntil("end-getting-started");
});
