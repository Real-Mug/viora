import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/**
 * ESLint flat config.
 *
 * The project shipped without one, which meant CI could not lint at all:
 * `next lint` prompts interactively to create a config when none exists, and
 * a prompt in CI hangs the job rather than failing it. That is why the lint
 * step was absent from the workflow.
 *
 * Next 16 removed `next lint`, so the script calls the ESLint CLI directly.
 * eslint-config-next 16 ships native flat configs, which are spread in below
 * (the FlatCompat bridge that Next 15 needed is gone).
 */
const config = [
  {
    ignores: [
      ".next/**",
      "out/**",
      "node_modules/**",
      "next-env.d.ts",
      // Generated: rewritten by scripts/generate-image-variants.mjs.
      "src/lib/data/image-manifest.json",
    ],
  },

  ...nextVitals,
  ...nextTs,

  {
    rules: {
      /**
       * Unused code is a real defect, but an argument deliberately named and
       * ignored is not. The underscore prefix is the escape hatch.
       */
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],

      /**
       * This project deliberately does not use next/image for a handful of
       * cases (the OG card, brand marks in metadata). Where <img> does appear
       * it is a considered choice, so warn rather than error.
       */
      "@next/next/no-img-element": "warn",

      /**
       * New in eslint-plugin-react-hooks 7 (eslint-config-next 16) and aimed at
       * React Compiler, which this project does not use. Every hit here is a
       * deliberate post-hydration read of browser-only state - consent in
       * localStorage, matchMedia, URL params, a missing IntersectionObserver -
       * which cannot happen during render without the static HTML failing to
       * hydrate. Setting state from those effects is the correct pattern.
       */
      "react-hooks/set-state-in-effect": "off",
    },
  },

  {
    // Build scripts are Node programs, not application code.
    files: ["scripts/**/*.mjs"],
    rules: {
      "no-console": "off",
    },
  },
];

export default config;
