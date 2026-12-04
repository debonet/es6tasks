"use strict";

const { version: sVersion } = require( "../package.json" );

// @implements s-2p197z@865cb8a
// @tested-by #t-9rfl3v
if( process.env.GITHUB_REF_TYPE !== "tag"
	|| process.env.GITHUB_REF_NAME !== `v${ sVersion }` ){
	process.stderr.write( "Release tag must match the package version.\n" );
	process.exitCode = 1;
}
