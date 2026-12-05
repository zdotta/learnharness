/**
 * THE SPANISH DICTIONARY — same shape and per-surface modules as zh-CN.
 *
 * One flat map — English source string → Spanish — assembled from the
 * per-surface modules. tests/i18n.test.ts holds every shipped dictionary to
 * the same rules: no key in two modules, no empty value, placeholders intact,
 * every t("…") literal covered.
 *
 * STYLE: neutral Spanish, tú (never usted), sentence case, no exclamation
 * marks. Glossary: sesión (session), grafo (graph), extracción (extraction),
 * prompt (prompt), modelo (model), proveedor (provider), razonamiento
 * (thinking), turno (turn), cadena (chain), proposición (proposition),
 * apuntes (notes). Product nouns, code, keys and {placeholders} stay as they are.
 */

import { ARTIFACTS } from "./artifacts.ts";
import { CHAT } from "./chat.ts";
import { COMMON } from "./common.ts";
import { DIALOGS } from "./dialogs.ts";
import { GRAPH } from "./graph.ts";
import { PLUGINS } from "./plugins.ts";
import { QUESTION } from "./question.ts";
import { SETTINGS } from "./settings.ts";
import { SIDEBAR } from "./sidebar.ts";

export const ES: Readonly<Record<string, string>> = Object.freeze({
	...COMMON,
	...SIDEBAR,
	...CHAT,
	...QUESTION,
	...GRAPH,
	...SETTINGS,
	...DIALOGS,
	...ARTIFACTS,
	...PLUGINS,
});
