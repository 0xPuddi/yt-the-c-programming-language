import { COLOR_PALETTE_DISTINCT_FOUR } from "@/utils/const";

/**
 * Maps a byte index to a color out of four distinct color, colors are cycled by length of the palette.
 *
 * @param idx Index of the byte
 * @returns Distinct color of the byte
 */
export const getByteColorByIndexFromPalette = (
	idx: number,
	palette: string[] = COLOR_PALETTE_DISTINCT_FOUR,
): string => palette[idx % palette.length];
