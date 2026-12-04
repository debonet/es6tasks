const aPackage = require( "../package.json" );
const { readFileSync: fsReadFileSync } = require( "node:fs" );
const { execFileSync: fExecFileSync } = require( "node:child_process" );
const { resolve: fPathResolve } = require( "node:path" );

// @proves s-4b0njf@814e1d7
// @proves s-esbypg@0fb8c7c
/* {#t-nn4sbt} */ test( "package identity and version", () => {
	expect( aPackage.name ).toBe( "@debonet/es6tasks" );
	expect( aPackage.version ).toBe( "4.0.1" );
});

// @proves s-nfgx6h@01764a4
/* {#t-axzdmc} */ test( "package entry point loads through the package root", () => {
	expect( require( ".." )).toBe( require( "../src/es6tasks.js" ));
});

// @proves s-2zrssx@861a57f
// @proves s-iynx3h@f6549b7
// @proves s-m8smcm@d01b433
/* {#t-gh89qd} */ test( "package scripts expose the documented development commands", () => {
	 expect( aPackage.scripts.test ).toBe( "jest test/*test*" );
	 expect( aPackage.scripts.validate ).toBe( "concord validate" );
	 expect( aPackage.scripts[ "spec-coverage" ]).toBe( "concord spec-coverage" );
	expect( aPackage.jest.testPathIgnorePatterns ).toContain( "/tmp/" );
});

// @proves s-uwmp1i@2111caa
// @proves s-2p197z@865cb8a
// @proves s-5j9l14@6a0b0f1
// @proves s-06lggd@1f67b81
// @proves s-zsnpcu@def17ef
// @proves s-459kfn@513f4e2
// @proves s-88xgm6@36523ea
// @proves s-oxnyiz@47503a2
/* {#t-9rfl3v} */ test( "publish workflow gates and publishes matching version tags through npm OIDC", () => {
	const sWorkflow = fsReadFileSync(
		fPathResolve( ".github/workflows/publish.yml" ), "utf8"
	);
	expect( sWorkflow ).toContain( 'tags:\n      - "v*"' );
	expect( sWorkflow ).toContain( "id-token: write" );
	expect( sWorkflow ).toContain( "npm run validate" );
	expect( sWorkflow ).toContain( "npm test" );
	expect( sWorkflow ).toContain( "npm run spec-coverage" );
	expect( sWorkflow ).toContain( "npm publish --access public" );
	expect( sWorkflow ).not.toContain( "NPM_TOKEN" );
	expect(() => fExecFileSync(
		"node",
		[ fPathResolve( "scripts/verify-release-tag.js" )],
		{ env : { ...process.env,
			GITHUB_REF_TYPE : "tag", GITHUB_REF_NAME : `v${ aPackage.version }`
		}}
	)).not.toThrow();
	expect(() => fExecFileSync(
		"node",
		[ fPathResolve( "scripts/verify-release-tag.js" )],
		{ env : { ...process.env,
			GITHUB_REF_TYPE : "tag", GITHUB_REF_NAME : "v0.0.0"
		}, stdio : "ignore" }
	)).toThrow();
});

// @proves s-7t6utj@1bc4bf4
// @proves s-qwqp6q@17ef536
// @proves s-44abp7@3a2a585
// @proves s-wf2npc@a76170e
// @proves s-4sjrqf@e41a46c
// @proves s-te4xk3@0131edb
// @proves s-7yz2y6@13e4af9
/* {#t-a3nx1s} */ test( "npm tarball contains only the public library files", () => {
	const aPacked = JSON.parse( fExecFileSync( "npm", [
		"pack", "--dry-run", "--json", "--cache", "./tmp/npm-cache"
	], { encoding : "utf8" }))[ 0 ];
	expect( aPacked.files.map(({ path: sPath }) => sPath ).sort())
		.toEqual([ "LICENSE", "README.md", "package.json", "src/es6tasks.js" ]);
});
