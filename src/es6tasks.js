// ===========================================================================
// ===========================================================================
class Task extends Promise{
	// @implements s-02605c@61f07ad
	// @implements s-m1xqqp@1c8b69e
	// @implements s-un1x1x@546fe66
	// @tested-by #t-o6xfrm
	// @tested-by #t-beg1yv
	// @tested-by #t-lnqrl3
	#vfProgress = [];
	#bSettled = false;

	// -------------------------------------------
	static get [ Symbol.species ](){
		return Promise;
	}

	// -------------------------------------------
	// @implements s-m8mhv7@c22d891
	// @tested-by #t-o6xfrm
	constructor( fxExecutor ){
		let fResolveT;
		let fRejectT;

		super(( fResolve, fReject ) => {
			fResolveT = fResolve;
			fRejectT = fReject;
		});

		const fSettle = () => {
			this.#bSettled = true;
		};
		Promise.prototype.then.call( this, fSettle, fSettle );

		try{
			fxExecutor( fResolveT, fRejectT, ( x ) => this.#fEmit( x ));
		}
		catch( xErr ){
			fRejectT( xErr );
		}
	}

	// -------------------------------------------
	// @implements s-ov2pli@c9120a3
	// @implements s-u6ixcl@d5d44db
	// @implements s-nq3for@00ddf82
	// @tested-by #t-p2d0qz
	// @tested-by #t-mj5smo
	// @tested-by #t-olyk6b
	#fEmit( x ){
		queueMicrotask(() => this.#fDeliver( x ));
	}

	// -------------------------------------------
	// @implements s-8fjdir@6123e71
	// @implements s-lou8ll@c463c1e
	// @implements s-kww7pb@ed47ab1
	// @implements s-7c5lcb@7d72c24
	// @implements s-cm61vi@ba60684
	// @implements s-ajl714@6395297
	// @implements s-u1dfpy@053bb11
	// @tested-by #t-o4mxxm
	// @tested-by #t-tlt278
	// @tested-by #t-nspihz
	// @tested-by #t-kwl151
	// @tested-by #t-2dkicj
	// @tested-by #t-3hl15p
	#fDeliver( x ){
		if ( this.#bSettled ){
			return;
		}
		for ( const f of this.#vfProgress ){
			this.#fInvoke( f, x );
		}
	}

	// -------------------------------------------
	// @implements s-sy9q1h@76d2f33
	// @implements s-seaftk@1ad1dd7
	// @implements s-jkuw3h@73bb9a2
	// @implements s-t7lry7@671ece1
	// @implements s-1om4pj@675afe8
	// @tested-by #t-szax25
	// @tested-by #t-3yq25d
	// @tested-by #t-sn387s
	#fInvoke( f, x ){
		try{
			f( x );
		}
		catch( xErr ){
			setTimeout(() => {
				throw xErr;
			}, 0 );
		}
	}

	// -------------------------------------------
	// @implements s-fkmyko@94297b3
	// @implements s-8tiyc4@2b63641
	// @tested-by #t-szax25
	progress( f ){
		this.#vfProgress.push( f );
		return this;
	}

	// -------------------------------------------
	// @implements s-801ety@72d1d1a
	// @implements s-wyyn8s@9cd5491
	// @implements s-fljg9y@2abff1a
	// @implements s-wv4cpg@a2481c1
	// @tested-by #t-82230a
	// @tested-by #t-lrjox4
	// @tested-by #t-9nuf6m
	then( fOk, fErr ){
		let task;
		const p = super.then(
			typeof fOk == "function"
				? ( x ) => this.#fxChained( task, fOk, x )
				: undefined,
			typeof fErr == "function"
				? ( x ) => this.#fxChained( task, fErr, x )
				: undefined
		);
		task = new Task(( fResolve, fReject ) => {
			p.then( fResolve, fReject );
		});
		this.progress(( x ) => task.#fEmit( x ));
		return task;
	}

	// -------------------------------------------
	// @implements s-t2inli@387b531
	// @implements s-4q3653@2e43161
	// @tested-by #t-9nuf6m
	// @tested-by #t-26pm15
	// @tested-by #t-xn4c6o
	// @tested-by #t-ekgf76
	#fxChained( task, f, x ){
		const xOut = f( x );
		if ( typeof xOut?.progress == "function" ){
			xOut.progress(( xReport ) => task.#fEmit( xReport ));
		}
		return xOut;
	}

	// -------------------------------------------
	// @implements s-3ftykx@6917665
	// @implements s-md1kno@273e650
	// @tested-by #t-lrjox4
	// @tested-by #t-xo1gyo
	catch( fErr ){
		return this.then( undefined, fErr );
	}

	// -------------------------------------------
	// @implements s-nq6axy@34a30c2
	// @implements s-aj72ri@a0e6335
	// @implements s-rs1tv5@c9b9540
	// @tested-by #t-lnqrl3
	// @tested-by #t-o9h92g
	// @tested-by #t-kwjmw9
	finally( f ){
		const fFinally = typeof f == "function" ? f : () => undefined;
		return this.then(
			( x ) => Promise.resolve( fFinally()).then(() => x ),
			( xErr ) => Promise.resolve( fFinally()).then(() => {
				throw xErr;
			})
		);
	}

	// -------------------------------------------
	// allSettled() and all() race() and any()
	// -------------------------------------------
	// @implements s-uk2ty0@52eda13
	// @implements s-3hkq7v@66d0ca3
	// @tested-by #t-ak06np
	// @tested-by #t-ygfqce
	static allSettled( vp ){
		return Task.#ftaskForwarded( super.allSettled( vp ), vp );
	}

	// -------------------------------------------
	// @implements s-7kqb0f@46c50f0
	// @implements s-rp5pqs@8ab3683
	// @tested-by #t-na7kvz
	// @tested-by #t-zpz6ih
	static all( vp ){
		return Task.#ftaskForwarded( super.all( vp ), vp );
	}

	// -------------------------------------------
	// @implements s-gc8551@2bb7fed
	// @implements s-rp5pqs@8ab3683
	// @tested-by #t-3hl15p
	static race( vp ){
		return Task.#ftaskForwarded( super.race( vp ), vp );
	}

	// -------------------------------------------
	// @implements s-slx02z@099290b
	// @implements s-rp5pqs@8ab3683
	// @tested-by #t-q57u9c
	static any( vp ){
		return Task.#ftaskForwarded( super.any( vp ), vp );
	}

	// -------------------------------------------
	// @implements s-3hkq7v@66d0ca3
	// @implements s-at9c79@04f91dd
	// @implements s-57q12u@2e10a8b
	// @implements s-s7mckj@5e2ceca
	// @implements s-apzss6@73e557d
	// @implements s-qh11lb@8e57687
	// @tested-by #t-zpz6ih
	// @tested-by #t-3hl15p
	// @tested-by #t-ak06np
	// @tested-by #t-ygfqce
	static #ftaskForwarded( task, vp ){
		vp.forEach(( p, n ) => {
			if ( p instanceof Task ){
				p.progress(( x ) => task.#fEmit({ task : n, report : x }));
			}
		});
		return task;
	}

	// -------------------------------------------
	// -------------------------------------------
	// @implements s-q8sdnu@16ce8dc
	// @implements s-iqnija@6378fa0
	// @implements s-zemlpn@12c94fd
	// @implements s-n907qr@c8e976f
	// @implements s-7j218y@2828aae
	// @implements s-7c3p3m@c2f9a98
	// @tested-by #t-er0uhj
	// @tested-by #t-rcxkrz
	// @tested-by #t-fxy6v1
	static async( fp ){
		if ( typeof fp != "function" ){
			throw new Error( "Task.async requires a promise-returning function" );
		}
		return ( ...vx ) => new Task(
			( fResolve, fReject, fReport ) => {
				fp( fReport, ...vx ).then( fResolve, fReject );
			}
		);
	}

	// -------------------------------------------
	// -------------------------------------------
	// @implements s-s3ho8a@095dd8e
	// @implements s-w0w6jk@338a5e7
	// @implements s-f2ngn7@49297a3
	// @tested-by #t-7geccd
	// @tested-by #t-93eqp5
	// @tested-by #t-u4mng7
	// @tested-by #t-aeaotv
	static taskify( x ){
		if ( x instanceof Task ){
			return x;
		}
		if ( x instanceof Promise ){
			return new Task(( fResolve, fReject ) => {
				x.then( fResolve, fReject );
			});
		}
		return Task.resolve( x );
	}
}


module.exports = Task;
