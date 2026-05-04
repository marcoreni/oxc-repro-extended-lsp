import standard from "./config-base/typescript-recommended.js";
import { defineConfig } from "oxlint";

export default defineConfig({
	extends: [standard],
	overrides: [
		{
			files: ["**/*.ts"],
			rules: {
				"typescript/no-floating-promises": "warn",
			},
		},
	],
});
