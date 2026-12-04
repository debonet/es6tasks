// Promise-subclass compatibility tests for the API described by specs/task-api.md.
const Task = require( "../src/es6tasks.js" );

// ---------------------------------------------------------------------------
function delay( dtm ){
	return new Promise(( fOk ) => setTimeout( fOk, dtm ));
}

// ---------------------------------------------------------------------------
// @proves s-02605c@61f07ad
// @proves s-m8mhv7@c22d891
/* {#t-o6xfrm} */ test("simple syncronous task progress reports", async ()=>{
	let s = "";

	const task = new Task((fOk, fErr, fReport)=>{
		fReport("here")
		fOk();
	});
	task.progress(( x ) => s = x);

	await task;

	expect( s ).toBe( "here" );
});


// ---------------------------------------------------------------------------
// @proves s-kww7pb@ed47ab1
/* {#t-nspihz} */ test("multple syncronous task reports all get captured", async ()=>{
	let s = "";

	const task = new Task((fOk, fErr, fReport)=>{
		fReport("here1")
		fReport("here2")
		fOk();
	});
	task.progress(( x ) => s += x);

	await task;

	expect( s ).toBe( "here1here2" );
});

// ---------------------------------------------------------------------------
// @proves s-ov2pli@c9120a3
// @proves s-kww7pb@ed47ab1
/* {#t-mj5smo} */ test("simple asyncronous task reports", async ()=>{
	let s = "";

	const task = new Task((fOk, fErr, fReport)=>{
		setTimeout(()=>{
			fReport( "here" )
			fOk("done");
		}, 100);
	});

	task.progress(( x ) => s += x + ":");
	task.then(( x ) => s += x);

	await task;

	expect( s ).toBe( "here:done" );
});


// ---------------------------------------------------------------------------
// @proves s-ov2pli@c9120a3
// @proves s-kww7pb@ed47ab1
/* {#t-p1eoc8} */ test("simple multiple asyncronous task reports", async ()=>{
	let s = "";

	const task = new Task(async (fOk, fErr, fReport)=>{
		fReport( "here0" )
		await delay( 10 );
		fReport( "here1" )
		await delay( 10 );
		fReport( "here2" )
		fOk("done");
	});

	task.progress(( x ) => s += x + ":");
	task.then(( x ) => s += x);

	await task;

	expect( s ).toBe( "here0:here1:here2:done" );
});

// ---------------------------------------------------------------------------
// @proves s-sy9q1h@76d2f33
// @proves s-kww7pb@ed47ab1
/* {#t-qh9v5p} */ test("tasks report 0", async ()=>{
	let s = "";

	const task = new Task(async (fOk, fErr, fReport)=>{
		fReport( 0 )
		await delay( 10 );
		fReport( 0 )
		fOk("done");
	}).then( x => x );

	task.progress(( x ) => s += x + ":");
	task.then(( x ) => s += x);

	await task;

	expect( s ).toBe( "0:0:done" );
});

// ---------------------------------------------------------------------------
// @proves s-fljg9y@2abff1a
// @proves s-wv4cpg@a2481c1
/* {#t-82230a} */ test("promise chains", async ()=>{
	let s = "";

	const task = new Task(async (fOk, fErr, fReport)=>{
		await delay( 10 );
		fReport( 1 )
		await delay( 10 );
		fReport( 2 )
		fOk("done");
	});

	task
		.progress(( x ) => s += "--" + ( x * 1000 ) + "--:");

	task.then(( x ) => s += x);

	await task;

	expect( s ).toBe( "--1000--:--2000--:done" );
});

// ---------------------------------------------------------------------------
// @proves s-801ety@72d1d1a
// @proves s-wyyn8s@9cd5491
// @proves s-3ftykx@6917665
/* {#t-lrjox4} */ test("rejections", async ()=>{
	let s = "";

	const task = new Task(async (fOk, fErr, fReport)=>{
		await delay( 10 );
		fReport( 1 )
		await delay( 10 );
		fReport( 2 )
		fErr("done");
	})
		.progress(( x ) => s += x + ":")
		.then(( x ) => s += "resolved:" + x)
		.catch(( x ) => s += "rejected:" + x)

	await task;

	expect( s ).toBe( "1:2:rejected:done" );
});

// ---------------------------------------------------------------------------
// @proves s-aj72ri@a0e6335
// @proves s-rs1tv5@c9b9540
/* {#t-o9h92g} */ test("finally", async ()=>{
	let s = "";

	const task = new Task(async (fOk, fErr, fReport)=>{
		await delay( 10 );
		fReport( 1 )
		await delay( 10 );
		fReport( 2 )
		fErr("done");
	})
		.progress(( x ) => s += x + ":")
		.then(( x ) => s += "resolved:" + x + ":")
		.catch(( x ) => s += "rejected:" + x + ":")
		.finally(() => s += "finally" )

	await task;

	expect( s ).toBe( "1:2:rejected:done:finally" );
});


// ---------------------------------------------------------------------------
// @proves s-t2inli@387b531
// @proves s-wv4cpg@a2481c1
/* {#t-xn4c6o} */ test("then chaining to new Task", async ()=>{
	let s = "";

	const task = new Task(async (fOk, fErr, fReport)=>{
		await delay( 10 );
		fReport( "progA" )
		await delay( 10 );
		fReport( "progB" )
		fOk("done1");
	})
		.progress(( x ) => s += "H1=" + x + ", ")
		.progress(( x ) => undefined )
		.then(
			()=>new Task(
				async (fOk, fErr, fReport)=>{
					await delay( 10 );
					fReport( "progC" )
					await delay( 10 );
					fReport( "progD" )
					fOk("done2");
				}
			),
			undefined
		)
		.progress(( x ) => s += 'H2=' + x + ", ")
		.finally(() => s += "finally" )

	await task;

	expect( s ).toBe(
		"H1=progA, H2=progA, H1=progB, H2=progB, H2=progC, H2=progD, finally"
	);
});

// ---------------------------------------------------------------------------
// @proves s-801ety@72d1d1a
// @proves s-fljg9y@2abff1a
// @proves s-wv4cpg@a2481c1
/* {#t-4pufgq} */ test("then chaining to non-task", async ()=>{
	let s = "";

	const task = new Task(async (fOk, fErr, fReport)=>{
		await delay( 10 );
		fReport( "progA" )
		await delay( 10 );
		fReport( "progB" )
		fOk("done1");
	})
		.progress(( x ) => s += "H1=" + x + ", ")
		.progress(( x ) => undefined )
		.then(
			()=> 5
		)
		.progress(( x ) => s += 'H2=' + x + ", ")
		.finally(() => s += "finally" )

	await task;

	expect( s ).toBe(
		"H1=progA, H2=progA, H1=progB, H2=progB, finally"
	);
});

// ---------------------------------------------------------------------------
// @proves s-3ftykx@6917665
// @proves s-4q3653@2e43161
/* {#t-ekgf76} */ test("catch chaining to new Task", async ()=>{
	let s = "";

	const task = new Task(async (fOk, fErr, fReport)=>{
		await delay( 10 );
		fReport( "progA" )
		await delay( 10 );
		fReport( "progB" )
		fErr("done1");
	})
		.progress(( x ) => s += "H1=" + x + ", ")
		.progress(( x ) => undefined )
		.catch(
			()=>new Task(
				async (fOk, fErr, fReport)=>{
					fReport( "progC" )
					await delay( 10 );
					fReport( "progD" )
					await delay( 10 );
					fReport( "progE" )
					fOk("done2");
				}
			)
		)
		.progress(( x ) => s += 'H2=' + x + ", ")
		.finally(() => s += "finally" )

	await task;

	expect( s ).toBe(
		"H1=progA, H2=progA, H1=progB, H2=progB, H2=progC, H2=progD, H2=progE, finally"
	);
});

// ---------------------------------------------------------------------------
// @proves s-3ftykx@6917665
// @proves s-md1kno@273e650
/* {#t-xo1gyo} */ test("catch chaining to non-task", async ()=>{
	let s = "";

	const task = new Task(async (fOk, fErr, fReport)=>{
		await delay( 10 );
		fReport( "progA" )
		await delay( 10 );
		fReport( "progB" )
		fErr("done1");
	})
		.progress(( x ) => s += "H1=" + x + ", ")
		.progress(( x ) => undefined )
		.catch(
			()=> 5
		)
		.progress(( x ) => s += 'H2=' + x + ", ")
		.finally(() => s += "finally" )

	await task;

	expect( s ).toBe(
		"H1=progA, H2=progA, H1=progB, H2=progB, finally"
	);
});

// ---------------------------------------------------------------------------
// @proves s-3hkq7v@66d0ca3
// @proves s-uk2ty0@52eda13
// @proves s-57q12u@2e10a8b
// @proves s-s7mckj@5e2ceca
/* {#t-ygfqce} */ test("Task.allSettled", async ()=>{
	let s = "";

	await Task.allSettled([
		new Task(async (fOk, fErr, fReport)=>{
			fReport("p1");
			await delay( 10 );
			fErr("reject");
		}),
		new Task(async (fOk, fErr, fReport)=>{
			await delay( 20 );
			fReport("p2");
			await delay( 30 );
			fOk("success");
		})
	])
		.progress(( x ) => s += "H1=" + x.task + ":" + x.report + " ")
		.progress(( x ) => undefined )
		.then(( x ) => s += JSON.stringify( x ));

	expect( s ).toBe(
		'H1=0:p1 H1=1:p2 [{"status":"rejected","reason":"reject"},{"status":"fulfilled","value":"success"}]'
	);
});

// ---------------------------------------------------------------------------
// @proves s-rp5pqs@8ab3683
// @proves s-7kqb0f@46c50f0
// @proves s-57q12u@2e10a8b
// @proves s-s7mckj@5e2ceca
/* {#t-na7kvz} */ test("Task.all", async ()=>{
	let s = "";

	await Task.all([
		new Task(async (fOk, fErr, fReport)=>{
			await delay( 100 );
			fReport("p1");
			await delay( 120 );
			fOk("success");
		}),
		new Task(async (fOk, fErr, fReport)=>{
			await delay( 2 );
			fReport("p2");
			await delay( 5 );
			fErr("reject");
		})
	])
		.progress(( x ) => s += "H1=" + x.task + ":" + x.report + " ")
		.then(( x ) => s += "SUCCESS:" + x )
		.catch(( x ) => s += "REJECT:" + x )
			;

	expect( s ).toBe(
		'H1=1:p2 REJECT:reject'
	);
});
