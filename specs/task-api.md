# Task API

## Promise behavior

* {#s-02605c <m-uikwpp@4ae80b6} A `Task` is a `Promise`.
* {#s-801ety <m-uikwpp@4ae80b6} `then` accepts the standard fulfillment handler.
* {#s-wyyn8s <m-uikwpp@4ae80b6} `then` accepts the standard rejection handler.
* {#s-fljg9y <m-uikwpp@4ae80b6} `then` returns a `Task`.
* {#s-3ftykx <m-uikwpp@4ae80b6} `catch(f)` behaves like `then(undefined, f)`.
* {#s-nq6axy <m-uikwpp@4ae80b6} `finally(f)` preserves the source task's fulfillment value when `f` completes normally.
* {#s-aj72ri <m-uikwpp@4ae80b6} `finally(f)` preserves the source task's rejection reason when `f` completes normally.
* {#s-m1xqqp <m-uikwpp@4ae80b6} `Task.resolve(x)` has the corresponding `Promise.resolve(x)` settlement behavior.
* {#s-un1x1x <m-uikwpp@4ae80b6} `Task.reject(reason)` has the corresponding `Promise.reject(reason)` settlement behavior.

## Async helpers

* {#s-q8sdnu <m-uikwpp@4ae80b6} `Task.async(fp)` returns a function that creates a `Task` when called.
* {#s-iqnija <m-uikwpp@4ae80b6} The function passed to `Task.async` receives the report function as its first argument.
* {#s-zemlpn <m-uikwpp@4ae80b6} The function passed to `Task.async` receives the wrapper's call arguments after the report function.
* {#s-n907qr <m-uikwpp@4ae80b6} The task returned by `Task.async` fulfills with the outcome of the wrapped function's returned promise.
* {#s-7j218y <m-uikwpp@4ae80b6} The task returned by `Task.async` rejects with the outcome of the wrapped function's returned promise.
* {#s-7c3p3m <m-uikwpp@4ae80b6} `Task.async` throws when its argument is not a function.
* {#s-s3ho8a <m-uikwpp@4ae80b6} `Task.taskify(x)` returns `x` unchanged when `x` is already a `Task`.
* {#s-w0w6jk <m-uikwpp@4ae80b6} `Task.taskify(x)` returns a `Task` that adopts the settlement of `x` when `x` is a `Promise`.
* {#s-f2ngn7 <m-uikwpp@4ae80b6} `Task.taskify(x)` returns a fulfilled `Task` containing `x` when `x` is neither a `Task` nor a `Promise`.
