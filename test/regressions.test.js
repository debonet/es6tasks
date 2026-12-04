const Task = require( "../src/es6tasks.js" );

function fpDelay( dtm ){
	return new Promise(( fOk ) => setTimeout( fOk, dtm ));
}

// @proves s-q8sdnu@16ce8dc
// @proves s-iqnija@6378fa0
// @proves s-zemlpn@12c94fd
// @proves s-n907qr@c8e976f
/* {#t-er0uhj} */ test( "Task.async wraps an async function into a real Task", async () => {
	const vx = [];

	const ftaskWork = Task.async( async ( fReport, zA, zB ) => {
		fReport( "start" );
		await fpDelay( 5 );
		fReport( "mid" );
		return zA + zB;
	});

	const task = ftaskWork( 2, 3 );
	expect( task instanceof Task ).toBe( true );

	task.progress(( x ) => vx.push( x ));

	const z = await task.then(( x ) => x );
	await fpDelay( 5 );

	expect( z ).toBe( 5 );
	expect( vx ).toEqual([ "start", "mid" ]);
});

// @proves s-02605c@61f07ad
/* {#t-beg1yv} */ test( "Task is a Promise and rejects when its executor throws", async () => {
	const xReason = new Error( "executor failed" );
	const task = new Task(() => {
		throw xReason;
	});

	expect( task instanceof Promise ).toBe( true );
	await expect( task ).rejects.toBe( xReason );
});

// @proves s-7j218y@2828aae
/* {#t-rcxkrz} */ test( "Task.async rejections propagate", async () => {
	const ftaskFail = Task.async( async () => {
		await fpDelay( 2 );
		throw new Error( "nope" );
	});

	await expect( ftaskFail()).rejects.toThrow( "nope" );
});

// @proves s-nq6axy@34a30c2
// @proves s-aj72ri@a0e6335
// @proves s-m1xqqp@1c8b69e
// @proves s-un1x1x@546fe66
/* {#t-lnqrl3} */ test( "finally preserves fulfillment and rejection outcomes", async () => {
	const xValue = await Task.resolve( 7 ).finally(() => Promise.resolve());
	expect( xValue ).toBe( 7 );

	const xReason = new Error( "rejected" );
	await expect( Task.reject( xReason ).finally(() => Promise.resolve())).rejects.toBe( xReason );
});

// @proves s-7c3p3m@c2f9a98
/* {#t-fxy6v1} */ test( "Task.async requires a function", () => {
	expect(() => Task.async( 5 )).toThrow(
		"Task.async requires a promise-returning function"
	);
});

// @proves s-w0w6jk@338a5e7
/* {#t-93eqp5} */ test( "taskify adopts a plain promise's fulfillment", async () => {
	const task = Task.taskify( fpDelay( 2 ).then(() => 7 ));

	expect( task instanceof Task ).toBe( true );
	expect( await task ).toBe( 7 );
});

// @proves s-w0w6jk@338a5e7
/* {#t-u4mng7} */ test( "taskify adopts a plain promise's rejection", async () => {
	const task = Task.taskify(
		fpDelay( 2 ).then(() => {
			throw new Error( "bad" );
		})
	);

	expect( task instanceof Task ).toBe( true );
	await expect( task ).rejects.toThrow( "bad" );
});

// @proves s-s3ho8a@095dd8e
/* {#t-7geccd} */ test( "taskify returns a Task argument unchanged", () => {
	const task = new Task(( fOk ) => fOk());

	expect( Task.taskify( task )).toBe( task );
});

// @proves s-f2ngn7@49297a3
/* {#t-aeaotv} */ test( "taskify resolves a raw value", async () => {
	const task = Task.taskify( 9 );

	expect( task instanceof Task ).toBe( true );
	expect( await task ).toBe( 9 );
});

/* {#t-h4ej03} */ test( "taskified task supports progress with no reports", async () => {
	const vx = [];

	const task = Task.taskify( fpDelay( 2 ).then(() => "ok" ));
	expect( task.progress(( x ) => vx.push( x ))).toBe( task );

	expect( await task ).toBe( "ok" );
	await fpDelay( 5 );

	expect( vx ).toEqual([]);
});
