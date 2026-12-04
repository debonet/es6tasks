const Task = require( "../src/es6tasks.js" );

function fpDelay( dtm ){
	return new Promise(( fOk ) => setTimeout( fOk, dtm ));
}

// @proves s-jkuw3h@73bb9a2
/* {#t-szuxqw} */ test( "observer returning undefined does not starve later observers", async () => {
	const vx = [];
	const vxDerived = [];

	const task = new Task(( fOk, fErr, fReport ) => {
		fReport( 1 );
		fOk();
	});

	task
		.progress(() => undefined )
		.progress(( x ) => vx.push( x ));

	const taskDerived = task
		.then(( x ) => x )
		.progress(( x ) => vxDerived.push( x ));

	await taskDerived;
	await fpDelay( 5 );

	expect( vx ).toEqual([ 1 ]);
	expect( vxDerived ).toEqual([ 1 ]);
});

// @proves s-fkmyko@94297b3
// @proves s-8tiyc4@2b63641
// @proves s-sy9q1h@76d2f33
// @proves s-seaftk@1ad1dd7
/* {#t-szax25} */ test( "observers run in attachment order with the same raw value", async () => {
	const vs = [];
	const vx = [];
	const aReport = { r : 0.5 };

	const task = new Task(( fOk, fErr, fReport ) => {
		fReport( aReport );
		fOk();
	});

	const taskChained = task
		.progress(( x ) => {
			vs.push( "first" );
			vx.push( x );
		})
		.progress(( x ) => {
			vs.push( "second" );
			vx.push( x );
		});

	expect( taskChained ).toBe( task );

	await task;
	await fpDelay( 5 );

	expect( vs ).toEqual([ "first", "second" ]);
	expect( vx[ 0 ]).toBe( aReport );
	expect( vx[ 1 ]).toBe( aReport );
});

// @proves s-jkuw3h@73bb9a2
/* {#t-3yq25d} */ test( "observer return values do not transform reports", async () => {
	const vx = [];

	const task = new Task(( fOk, fErr, fReport ) => {
		fReport( 1 );
		fOk();
	});

	task
		.progress(( x ) => x * 1000 )
		.progress(( x ) => vx.push( x ));

	await task;
	await fpDelay( 5 );

	expect( vx ).toEqual([ 1 ]);
});

// @proves s-ov2pli@c9120a3
/* {#t-p2d0qz} */ test( "delivery is never synchronous", () => {
	let bDelivered = false;

	const task = new Task(( fOk, fErr, fReport ) => {
		fReport( 1 );
		fOk();
	});

	task.progress(() => {
		bDelivered = true;
	});

	expect( bDelivered ).toBe( false );
	return task.then(() => expect( bDelivered ).toBe( true ));
});

// @proves s-8fjdir@6123e71
/* {#t-o4mxxm} */ test( "same-tick attachment receives a synchronous report", async () => {
	const vx = [];

	const task = new Task(( fOk, fErr, fReport ) => {
		fReport( "early" );
		setTimeout( fOk, 5 );
	});

	task.progress(( x ) => vx.push( x ));

	await task;

	expect( vx ).toEqual([ "early" ]);
});

// @proves s-lou8ll@c463c1e
/* {#t-tlt278} */ test( "later-tick attachment misses earlier reports", async () => {
	const vx = [];

	const task = new Task(( fOk, fErr, fReport ) => {
		fReport( "early" );
		setTimeout(() => {
			fReport( "late" );
			fOk();
		}, 10 );
	});

	await fpDelay( 0 );
	task.progress(( x ) => vx.push( x ));

	await task;
	await fpDelay( 5 );

	expect( vx ).toEqual([ "late" ]);
});

// @proves s-7c5lcb@7d72c24
// @proves s-cm61vi@ba60684
/* {#t-kwl151} */ test( "reports issued after the settling call are dropped", async () => {
	const vx = [];

	const task = new Task(( fOk, fErr, fReport ) => {
		fReport( "before" );
		fOk( "value" );
		fReport( "after" );
	});

	task.progress(( x ) => vx.push( x ));

	await task;
	await fpDelay( 5 );

	expect( vx ).toEqual([ "before" ]);
});

// @proves s-ajl714@6395297
/* {#t-2dkicj} */ test( "reports continue after fResolve with a pending promise", async () => {
	const vx = [];
	let fOkInner;
	const pInner = new Promise(( fOk ) => {
		fOkInner = fOk;
	});

	let fReportT;
	const task = new Task(( fOk, fErr, fReport ) => {
		fReportT = fReport;
		fOk( pInner );
	});

	task.progress(( x ) => vx.push( x ));

	fReportT( "afterResolveCall" );
	await fpDelay( 5 );
	fReportT( "stillPending" );
	await fpDelay( 5 );

	fOkInner();
	await task;
	await fpDelay( 5 );
	fReportT( "afterSettle" );
	await fpDelay( 5 );

	expect( vx ).toEqual([ "afterResolveCall", "stillPending" ]);
});

// @proves s-wv4cpg@a2481c1
// @proves s-t2inli@387b531
// @proves s-fljg9y@2abff1a
/* {#t-9nuf6m} */ test( "attachment position selects the observation window", async () => {
	const vxStageA = [];
	const vxWhole = [];

	const taskA = new Task( async ( fOk, fErr, fReport ) => {
		fReport( "a1" );
		await fpDelay( 5 );
		fReport( "a2" );
		fOk();
	});

	const ftaskB = () => new Task( async ( fOk, fErr, fReport ) => {
		fReport( "b1" );
		await fpDelay( 5 );
		fReport( "b2" );
		fOk();
	});

	const taskWhole = taskA
		.progress(( x ) => vxStageA.push( x ))
		.then( ftaskB )
		.progress(( x ) => vxWhole.push( x ));

	await taskWhole;
	await fpDelay( 10 );

	expect( vxStageA ).toEqual([ "a1", "a2" ]);
	expect( vxWhole ).toEqual([ "a1", "a2", "b1", "b2" ]);
});

// @proves s-md1kno@273e650
// @proves s-4q3653@2e43161
/* {#t-26pm15} */ test( "catch-handler-returned task reports forward", async () => {
	const vx = [];

	const task = new Task( async ( fOk, fErr ) => {
		await fpDelay( 5 );
		fErr( "bad" );
	});

	const taskRecovered = task
		.catch(() => new Task( async ( fOk, fErr, fReport ) => {
			fReport( "recovering" );
			await fpDelay( 5 );
			fOk( "recovered" );
		}))
		.progress(( x ) => vx.push( x ));

	const x = await taskRecovered;
	await fpDelay( 5 );

	expect( x ).toBe( "recovered" );
	expect( vx ).toEqual([ "recovering" ]);
});

// @proves s-rs1tv5@c9b9540
// @proves s-u1dfpy@053bb11
/* {#t-2htiq9} */ test( "finally-derived tasks forward the parent stream", async () => {
	const vx = [];
	let bRan = false;

	const task = new Task( async ( fOk, fErr, fReport ) => {
		fReport( "step" );
		await fpDelay( 5 );
		fOk( "done" );
	});

	const taskFinal = task
		.finally(() => {
			bRan = true;
		})
		.progress(( x ) => vx.push( x ));

	const x = await taskFinal;
	await fpDelay( 5 );

	expect( x ).toBe( "done" );
	expect( bRan ).toBe( true );
	expect( vx ).toEqual([ "step" ]);
});

// @proves s-t7lry7@671ece1
// @proves s-1om4pj@675afe8
/* {#t-sn387s} */ test( "a throwing observer does not starve later observers", async () => {
	jest.useFakeTimers({ doNotFake : [ "queueMicrotask" ]});
	const vx = [];

	try{
		const task = new Task(( fOk, fErr, fReport ) => {
			fReport( 1 );
			fOk();
		});

		task
			.progress(() => {
				throw new Error( "boom" );
			})
			.progress(( x ) => vx.push( x ));

		await task;

		expect( vx ).toEqual([ 1 ]);
		expect(() => jest.runAllTimers()).toThrow( "boom" );
	}
	finally{
		jest.useRealTimers();
	}
});

/* {#t-l0hzkc} */ test( "then ignores a third options argument", async () => {
	const vx = [];

	const task = new Task(( fOk ) => {
		fOk( 1 );
	});

	const taskDerived = task.then(
		( x ) => x + 1,
		undefined,
		{ started : "Started", done : "Done" }
	);
	taskDerived.progress(( x ) => vx.push( x ));

	const x = await taskDerived;
	await fpDelay( 5 );

	expect( x ).toBe( 2 );
	expect( vx ).toEqual([]);
});

/* {#t-4duini} */ test( "constructor takes a single argument and emits no markers", async () => {
	const vx = [];

	const task = new Task(
		( fOk, fErr, fReport ) => {
			fReport( "only" );
			fOk( "done" );
		},
		{ started : "Started", done : "Done", error : "Error" }
	);
	task.progress(( x ) => vx.push( x ));

	await task;
	await fpDelay( 5 );

	expect( vx ).toEqual([ "only" ]);
});

// @proves s-rp5pqs@8ab3683
// @proves s-3hkq7v@66d0ca3
// @proves s-at9c79@04f91dd
// @proves s-57q12u@2e10a8b
// @proves s-s7mckj@5e2ceca
// @proves s-apzss6@73e557d
/* {#t-zpz6ih} */ test( "combinator member reports use the wrapper format", async () => {
	const vx = [];

	const taskCombined = Task.all([
		new Task( async ( fOk, fErr, fReport ) => {
			fReport( "p1" );
			await fpDelay( 5 );
			fOk( 1 );
		}),
		new Task( async ( fOk, fErr, fReport ) => {
			await fpDelay( 2 );
			fReport( "p2" );
			fOk( 2 );
		}),
		Promise.resolve( 3 ),
		4
	]);

	taskCombined.progress(( x ) => vx.push( x ));

	const vxResult = await taskCombined;
	await fpDelay( 5 );

	expect( vxResult ).toEqual([ 1, 2, 3, 4 ]);
	expect( vx ).toEqual([
		{ task : 0, report : "p1" },
		{ task : 1, report : "p2" }
	]);
});

// @proves s-rp5pqs@8ab3683
// @proves s-qh11lb@8e57687
// @proves s-u1dfpy@053bb11
// @proves s-gc8551@2bb7fed
/* {#t-3hl15p} */ test( "member reports after the combined task settles are dropped", async () => {
	const vx = [];

	const taskCombined = Task.race([
		new Task(( fOk ) => {
			fOk( "fast" );
		}),
		new Task( async ( fOk, fErr, fReport ) => {
			await fpDelay( 10 );
			fReport( "slow" );
			fOk( "slow" );
		})
	]);

	taskCombined.progress(( x ) => vx.push( x ));

	const x = await taskCombined;
	await fpDelay( 20 );

	expect( x ).toBe( "fast" );
	expect( vx ).toEqual([]);
});

// @proves s-uk2ty0@52eda13
// @proves s-57q12u@2e10a8b
// @proves s-s7mckj@5e2ceca
/* {#t-ak06np} */ test( "allSettled forwards member reports across rejections", async () => {
	const vx = [];

	const taskCombined = Task.allSettled([
		new Task( async ( fOk, fErr, fReport ) => {
			fReport( "p1" );
			await fpDelay( 2 );
			fErr( "reject" );
		}),
		new Task( async ( fOk, fErr, fReport ) => {
			await fpDelay( 5 );
			fReport( "p2" );
			await fpDelay( 5 );
			fOk( "success" );
		})
	]);

	taskCombined.progress(( x ) => vx.push( x ));

	const vaResult = await taskCombined;
	await fpDelay( 5 );

	expect( vaResult ).toEqual([
		{ status : "rejected", reason : "reject" },
		{ status : "fulfilled", value : "success" }
	]);
	expect( vx ).toEqual([
		{ task : 0, report : "p1" },
		{ task : 1, report : "p2" }
	]);
});

// @proves s-rs1tv5@c9b9540
/* {#t-kwjmw9} */ test( "finally returns a reporting Task and forwards source reports", async () => {
	const vx = [];
	const task = new Task(( fOk, fErr, fReport ) => {
		fReport( "working" );
		fOk( 7 );
	});
	const taskFinally = task.finally(() => undefined );

	expect( taskFinally instanceof Task ).toBe( true );
	taskFinally.progress(( x ) => vx.push( x ));
	expect( await taskFinally ).toBe( 7 );
	await fpDelay( 5 );
	expect( vx ).toEqual([ "working" ]);
});

// @proves s-slx02z@099290b
// @proves s-rp5pqs@8ab3683
/* {#t-q57u9c} */ test( "any follows Promise.any settlement behavior", async () => {
	const taskAny = Task.any([
		Task.reject( "first" ),
		Task.resolve( "winner" )
	]);

	expect( taskAny instanceof Task ).toBe( true );
	expect( await taskAny ).toBe( "winner" );
});

// @proves s-u6ixcl@d5d44db
// @proves s-nq3for@00ddf82
/* {#t-olyk6b} */ test( "fReport does not throw and has no meaningful return", async () => {
	let fReportT;
	const task = new Task(( fOk, fErr, fReport ) => {
		fReportT = fReport;
		fOk();
	});

	expect(() => fReportT( "first" )).not.toThrow();
	expect( fReportT( "second" )).toBeUndefined();
	await task;
});
