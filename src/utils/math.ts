/**
 * Generates a random number between two values, inclusive.
 * If from is greater than to, they will be swapped.
 * 
 * @param from lowerbound of random number range, inclusive
 * @param to upperbound of random number range, excluded
 * @returns randomly generated number between from, included, and to, excluded.
 */
export function randomNumber(from: number, to: number) {
	if (from > to) {
		const tmp = to;
		to = from;
		from = tmp;
	}

	return Math.random() * (to - from) + from;
}
