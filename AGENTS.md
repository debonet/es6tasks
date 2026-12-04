This project uses Concord.

Read `node_modules/@debonet/concord/AGENTS.md` before working in this project.

This project uses IDD. Before other work, read the installed package's instructions at the path printed by `node -p "require.resolve('@debonet/idd/INSTRUCTIONS.md')"`. If IDD is not installed, run `npm install --save-dev @debonet/idd --cache ./tmp/npm-cache` first.

Concord migrations applied through: 2026-12-04

# Project Guidance

`es6tasks` is a CommonJS Promise subclass that adds asynchronous progress reporting. Implementation is in `src/es6tasks.js`; Jest tests are in `test/`; behavior specifications are in `specs/`; the package README is the user-facing API guide. Keep package behavior and documentation consistent with `es6pacts`, which depends on `@debonet/es6tasks`.

Run `npm test` for the Jest suite, `npm run validate` for Concord's commit gate, and `npm run spec-coverage` for execution coverage. There is no build step.

Follow the existing JavaScript style: tabs for indentation, CommonJS exports, and descriptive names using the established `f`/`p`/`a` prefixes where relevant. Tests use Jest and `*.test.js` names.
