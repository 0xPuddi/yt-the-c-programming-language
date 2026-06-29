// Take Aways:

import { makeScene2D } from "@motion-canvas/2d";
import {
	Direction,
	all,
	slideTransition,
	waitUntil,
} from "@motion-canvas/core";

import { BackgroundWrapper } from "@/layout/background";

export default makeScene2D(function* (view) {
	// to animate we need a reference to the object

	// add element to the scene
	view.add(<BackgroundWrapper children={""}></BackgroundWrapper>);

	// Transition
	yield* slideTransition(Direction.Right);
	yield* waitUntil("start");

	yield* all();
});
