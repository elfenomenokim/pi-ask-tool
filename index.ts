/** Ask the owner one question through Pi's built-in UI dialogs. */
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

const Params = Type.Object({
	question: Type.String({ description: "Question to show the owner" }),
	options: Type.Optional(Type.Array(Type.String(), { minItems: 2, maxItems: 6, description: "Choices for a selection" })),
	kind: Type.Optional(Type.Union([Type.Literal("select"), Type.Literal("confirm"), Type.Literal("input")], {
		description: "Dialog type; defaults to select when options exist, otherwise input",
	})),
});

export default function (pi: ExtensionAPI) {
	pi.registerTool({
		name: "ask",
		label: "Ask",
		description: "Ask the owner a genuine unresolved choice using Pi's interactive UI.",
		promptGuidelines: ["Use ask only for a genuine choice the task cannot settle alone; never ask permission to do an assigned task."],
		parameters: Params,
		executionMode: "sequential",
		async execute(_toolCallId, params, signal, _onUpdate, ctx) {
			if (!ctx.hasUI) {
				return { content: [{ type: "text", text: "no one to ask; proceed with your best judgment and say which assumption you made" }] };
			}

			// A selection with nothing to pick would open an empty list, so it becomes a typed answer.
			const kind = params.options ? (params.kind ?? "select") : params.kind === "confirm" ? "confirm" : "input";
			// The signal closes an open dialog when the run is aborted.
			const answer = kind === "confirm"
				? await ctx.ui.confirm(params.question, "", { signal })
				: kind === "select"
					? await ctx.ui.select(params.question, params.options ?? [], { signal })
					: await ctx.ui.input(params.question, undefined, { signal });
			const cancelled = answer === undefined || signal?.aborted;
			return { content: [{ type: "text", text: cancelled ? "cancelled" : `answer: ${answer}` }] };
		},
	});
}
