import { CHAR_NUL } from "@/utils/const";

/**
 * From a single character it returns the unicode character value, if it is more than a character it returns null value (zero byte)
 *
 * @param char character to be converted to unicode
 * @returns the unicode of the character or zero byte
 */
export const charToBit = (char: string): number =>
	char.length > 2 ? CHAR_NUL : char.charCodeAt(0);

/**
 * From a string it returns an array of UTF-8 values encoding the string
 *
 * @param str string to be converted to UTF-8 representation values
 * @returns the UTF-8 array
 */
export const utf8ToBits = (str: string): number[] =>
	Array.from(new TextEncoder().encode(str));
