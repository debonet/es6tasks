# Package and development commands

* {#s-4b0njf <arch} The published package is named `@debonet/es6tasks`.
* {#s-nfgx6h <arch} The package can be loaded with `require("@debonet/es6tasks")`.
* {#s-esbypg <m-9reihc@a7912e3} The published `@debonet/es6tasks` release uses version `4.0.1`.
* {#s-2zrssx <arch} `npm test` runs the project's Jest test suite.
* {#s-iynx3h <arch} `npm run validate` runs `concord validate` from the project root.
* {#s-m8smcm <arch} `npm run spec-coverage` runs `concord spec-coverage` from the project root.
* {#s-uwmp1i <arch} Pushing a tag named `v<package version>` triggers the package's GitHub Actions publish workflow.
* {#s-2p197z <arch} Before publishing, the workflow verifies that the pushed version tag matches `package.json`'s version.
* {#s-5j9l14 <arch} Before publishing, the workflow runs `concord validate`.
* {#s-06lggd <arch} Before publishing, the workflow runs the Jest suite.
* {#s-zsnpcu <arch} Before publishing, the workflow runs `concord spec-coverage`.
* {#s-459kfn <arch} The workflow publishes the public package to npm.
* {#s-88xgm6 <arch} The workflow authenticates npm publication using GitHub OIDC trusted publishing.
* {#s-oxnyiz <arch} The publish workflow does not use a long-lived npm token.
* {#s-7t6utj <arch} The npm tarball includes `src/es6tasks.js`.
* {#s-qwqp6q <arch} The npm tarball includes `README.md`.
* {#s-44abp7 <arch} The npm tarball includes `LICENSE`.
* {#s-wf2npc <arch} The npm tarball includes `package.json`.
* {#s-4sjrqf <arch} The npm tarball excludes repository tooling.
* {#s-te4xk3 <arch} The npm tarball excludes tests.
* {#s-7yz2y6 <arch} The npm tarball excludes specifications.
