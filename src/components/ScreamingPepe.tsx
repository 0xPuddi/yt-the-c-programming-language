import { Node, Img, Circle, Layout } from "@motion-canvas/2d";
import {
	Reference,
	all,
	any,
	createRef,
	loop,
} from "@motion-canvas/core";

import { randomNumber } from "@/utils/math";

import screamingPepe from "@/images/pepe-screaming-red.png";

// Non-Generator function: No animation, static element
export function* ScreamingPepe(
	parentNode: Reference<Layout> | Reference<Node>,
	scale: number,
	x: number,
	y: number,
	duration: number = 10,
	N_PARTICLES: number = 100
) {
	const img = createRef<Img>();
	const particles = Array.from({ length: N_PARTICLES }, () =>
		createRef<Circle>(),
	); // 20 particles

	parentNode().add(
		<Layout width={`100%`} height={`100%`}>
			<Img
				ref={img}
				src={screamingPepe}
				scale={scale}
				position={{
					x: x,
					y: y,
				}}
			></Img>
		</Layout>,
	);

	particles.map((ref, i) => {
		img().add(
			<Circle
				ref={ref}
				position={{
					x: randomNumber(-500, 900), // range: -500 to 900
					y: randomNumber(1000, 3000), // smooth out first transition
				}}
				skew={{
					x: (Math.random() <= 0.5 ? -1 : 1) * randomNumber(20, 40),
					y: (Math.random() <= 0.5 ? -1 : 1) * randomNumber(20, 40),
				}}
				opacity={1}
				key={`red-aura-circle-${i}`}
				size={75}
				fill={"red"}
			/>,
		);
	});

	// why 15s actually last only for 3 seconds?
	// even time from to influences overall animation execution time, why so?
	const shakingDuration = 0.16;
	yield* any(
		// shaking
		loop(duration / shakingDuration, function* () {
			yield* img()
				.absoluteRotation(1, shakingDuration / 2)
				.to(-1, shakingDuration / 2);
		}),

		// particles effect
		...particles.map((ref) => {
			const particleTime = randomNumber(0.5, 7);
			const loopDuration = duration / particleTime;

			return loop(loopDuration, function* () {
				// 5s routine
				// Continue moving up to -900 to -1200, fade out
				yield* all(
					ref().position.y(randomNumber(-900, -1200), particleTime),
					ref().position.x(randomNumber(-500, 900), particleTime),
					ref()
						.absoluteRotation(90, particleTime)
						.to(-90, particleTime),
					ref().opacity(0, particleTime),
				);

				// Instantly reset to initial state (y = 1300, opacity = 0) with no transition
				ref().opacity(1);
				ref().position.y(1300);
			});
		}),
	);
}
