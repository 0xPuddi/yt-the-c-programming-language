import { randomNumber } from "@/utils/math";

/**
 * Array table with all ascending Hexadecimal values from 0 to F, uppercase.
 */
export const HEX_VALUES: string[] = [
	`0`,
	`1`,
	`2`,
	`3`,
	`4`,
	`5`,
	`6`,
	`7`,
	`8`,
	`9`,
	`A`,
	`B`,
	`C`,
	`D`,
	`E`,
	`F`,
];

/**
 * Returns a random single hexadecimal value from the HEX_VALUES array.
 * Uses {@link randomNumber} to generate a random index between 0 and 15, inclusive.
 *
 * @returns {string} Random single hexadecimal value
 */
export const randomHexValue = (): string => {
	const index = Math.floor(randomNumber(0, 16));
	if (!Number.isInteger(index) || (index < 0 && 15 < index)) {
		throw new Error(
			`index ${index} is not a valid single hexadecimal value`,
		);
	}

	return HEX_VALUES[index];
};

/**
 * Returns an array of random hexadecimal values.
 * Uses {@link randomHexValue} to generate a random hexadecimal value.
 *
 * @param bytes Number of bytes to generate
 * @returns Array of random hexadecimal values
 */
export const randomHexValues = (bytes: number): string[] => {
	const hex = [];

	// a byte is made up of two hex
	for (let i = 0; i < bytes * 2; i++) {
		const h = randomHexValue();
		if (typeof h !== "string") {
			throw new Error(
				`randomHexValue did not return hexadecimal value: ${h}`,
			);
		}

		hex.push(h);
	}

	return hex;
};

/**
 * Returns a random hexadecimal string of a given number of bytes.
 * Uses {@link randomHexValues} to generate an array of random hexadecimal values.
 *
 * @param bytes Number of bytes to generate
 * @returns Random hexadecimal string
 */
export const hexToNumber = (hex: string): number => {
	for (let i = hex.startsWith("0x") ? 2 : 0; i < hex.length; i++) {
		if (
			!HEX_VALUES.reduce(
				(prev, cur) =>
					prev || cur == hex[i] || cur.toLowerCase() == hex[i],
				false,
			)
		) {
			throw new Error(
				`${hex} is not an hexadecimal string at character index ${i}`,
			);
		}
	}

	return Number(hex);
};

/**
 * Returns the hexadecimal representation of the number
 *
 * @param n number to be converted to hexadecimal
 * @param size the size of the string length, if n representation is smaller then size, the string is padded by zeros
 * @returns hexadecimal string of number
 */
export const numberToHex = (n: number, size: number = 1): string =>
	n.toString(16).toUpperCase().padStart(size, `0`);

/**
 * Returns the hexadecimal representation of the number
 *
 * @param n the number to be represented as hexadecimal
 * @param size the size of the hexadecimal to be returned, exclusive of "0x"
 * @returns hexadecimal representation of n, prefixed by "0x"
 */
export const numberToHexLabeled = (n: number, size: number = 1): string =>
	`0x${numberToHex(n, size)}`;

/**
 * Converts a binary string to hexadecimal representation
 *
 * @param binaryStr the binary string to be converted
 * @param size the size to pad up to
 * @returns Hexadecimal string
 */
export const binaryToHex = (binaryStr: string, size: number = 1): string =>
	parseInt(binaryStr, 2).toString(16).toUpperCase().padStart(size, `0`);

/**
 * Converts a binary string to hexadecimal representation with `0x` prefix
 *
 * @param binaryStr the binary string representation
 * @param size the size of the hexadecimal string, exclusive of `0x`
 * @returns Hexadecimal string prefixed by `0x`
 */
export const binaryToHexLabeled = (
	binaryStr: string,
	size: number = 1,
): string => `0x${binaryToHex(binaryStr, size)}`;
