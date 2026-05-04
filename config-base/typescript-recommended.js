import { defineConfig } from "oxlint";

export default defineConfig({
	overrides: [
		// Typescript (the big stuff)
		{
			files: ["**/*.ts"],
			rules: {
        "typescript/no-floating-promises": "error",
      }
		},

	],
	options: {
		typeAware: true,
	},
});
