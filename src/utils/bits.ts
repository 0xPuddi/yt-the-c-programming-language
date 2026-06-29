import { charToBit } from "@/utils/ascii";

/**
 * From a number returns its bit representation, and if it is smaller then a byte it pads it with zeros.
 *
 * @param n number to be represented as bits
 * @returns the number in bits representation of at least a byte
 */
export const numberToBitsString = (n: number) => n.toString(2).padStart(8, "0");

/**
 * From a number returns its bit representation, and if it is smaller then a quartet bits, it pads it with zeros.
 *
 * @param n number to be represented as a quartet bits
 * @returns the number in bits representation of at least a quartet
 */
export const numberToStringQuartetBit = (n: number) =>
	n.toString(2).padStart(4, "0");

/**
 * From a character returns its unicode representation as tring, and if it is smaller than a quartet bits, it pads it with zeros.
 * If there are multiple characters it return the zero byte
 *
 * @param char character to be represented in unicode
 * @returns the character in unicode representation or zero byte
 */
export const charToStringBits = (char: string): string =>
	numberToBitsString(charToBit(char));

/**
 * From a binary string it returns the represented unicode character as a string.
 * Uses {@link fromCharCode} for conversion, so it wraps around
 *
 * @param byte bit string to be converted to character
 * @returns the represented character as string
 */
export const stringBitsToChar = (byte: string): string =>
	String.fromCharCode(parseInt(byte, 2));

/**
 * Converts a number to its twos complement binary string representation.
 * The representation has at least bits size, which by default has 32 bits (4 bytes) size, if smaller it pads it with zeros.
 *
 * @param num number to be converted
 * @param bits bit string size, defaults to `32`
 * @returns signed binary string of at least 32 bits
 */
export const toSignedBinary = (num: number, bits: number = 32) =>
	(num >>> 0).toString(2).padStart(bits, "0");
