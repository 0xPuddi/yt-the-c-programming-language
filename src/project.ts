import { makeProject } from "@motion-canvas/core";

import introPart1 from "./scenes/1-A-Tutorial-Introduction/Part-1/intro?scene";
import setup from "./scenes/1-A-Tutorial-Introduction/Part-1/setup?scene";
import gettingStarted from "./scenes/1-A-Tutorial-Introduction/Part-1/getting-started?scene";
import variablesArithmeticExpressions from "./scenes/1-A-Tutorial-Introduction/Part-1/variables-arithmetic-expressions?scene";
import symbolicConstants from "./scenes/1-A-Tutorial-Introduction/Part-1/symbolic-constants?scene";
import outroPart1 from "./scenes/1-A-Tutorial-Introduction/Part-1/outro?scene";

const ATI_PART_1 = [
	introPart1,
	setup,
	gettingStarted,
	variablesArithmeticExpressions,
	symbolicConstants,
	outroPart1,
];

// Part 2 is TODO
import introPart2 from "./scenes/1-A-Tutorial-Introduction/Part-2/intro?scene";
import characterIo from "./scenes/1-A-Tutorial-Introduction/Part-2/character-io?scene";
import arrays from "./scenes/1-A-Tutorial-Introduction/Part-2/arrays?scene";
import functions from "./scenes/1-A-Tutorial-Introduction/Part-2/functions?scene";
import strings from "./scenes/1-A-Tutorial-Introduction/Part-2/strings?scene";
import externalVariables from "./scenes/1-A-Tutorial-Introduction/Part-2/external-variables?scene";
import outroPart2 from "./scenes/1-A-Tutorial-Introduction/Part-2/outro?scene";

const ATI_PART_2 = [
	introPart2,
	characterIo,
	arrays,
	functions,
	strings,
	externalVariables,
	outroPart2,
];

import { Code, LezerHighlighter } from "@motion-canvas/2d";
import { parser } from "@lezer/cpp";

Code.defaultHighlighter = new LezerHighlighter(parser);

export default makeProject({
	scenes: [...ATI_PART_1],
});
