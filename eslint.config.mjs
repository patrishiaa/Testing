import js from "@eslint/js";
import tseslint from "typescript-eslint";
import playwright from "eslint-plugin-playwright";

export default [
    js.configs.recommended,

    ...tseslint.configs.recommended,

    {
        files: ["**/*.ts"],
        rules: {
            "no-unused-vars": "warn",
            "no-console": "warn",
        },
    },

    {
        files: ["tests/**/*.ts"],
        ...playwright.configs["flat/recommended"],
        rules: {
            "playwright/expect-expect": "off",
        },
    },
];