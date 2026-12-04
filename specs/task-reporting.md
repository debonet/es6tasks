# Task reporting

## Reports and observers

* {#s-m8mhv7 <m-uwxeoa@ea357a9} A `Task` executor receives `fResolve`, `fReject`, and `fReport` in that order.
* {#s-fkmyko <m-uwxeoa@ea357a9} Calling `.progress(f)` adds `f` as an observer.
* {#s-8tiyc4 <m-uwxeoa@ea357a9} Calling `.progress(f)` returns the same task.
* {#s-sy9q1h <m-uwxeoa@ea357a9} Every observer receives the original value passed to `fReport`.
* {#s-seaftk <m-uwxeoa@ea357a9} Observers receive each report in attachment order.
* {#s-jkuw3h <m-uwxeoa@ea357a9} An observer's return value does not change delivery to any observer.
* {#s-t7lry7 <m-uwxeoa@ea357a9} An observer that throws does not prevent the other observers from receiving the report.
* {#s-1om4pj <m-uwxeoa@ea357a9} An observer exception is surfaced asynchronously.
* {#s-u6ixcl <m-uwxeoa@ea357a9} Calling `fReport(x)` does not throw.
* {#s-nq3for <m-uwxeoa@ea357a9} Calling `fReport(x)` does not return a meaningful value.

## Delivery and settlement

* {#s-ov2pli <m-8fos63@9512794} Calling `fReport(x)` schedules observer delivery asynchronously and does not call observers synchronously.
* {#s-8fjdir <m-8fos63@9512794} Observers attached before a queued report is delivered receive it, including observers attached later in the same turn as a synchronous report.
* {#s-lou8ll <m-8fos63@9512794} A report delivered before an observer is attached is not replayed to that observer.
* {#s-kww7pb <m-8fos63@9512794} Reports from one task are delivered in the order they were emitted.
* {#s-7c5lcb <m-8fos63@9512794} Reports emitted before the task settles are delivered.
* {#s-cm61vi <m-8fos63@9512794} Reports emitted after the task settles are dropped.
* {#s-ajl714 <m-8fos63@9512794} Resolving a task with a pending thenable does not suppress reports before that thenable settles.

## Derived tasks

* {#s-wv4cpg <m-7z6fjo@e9b70ff} A task returned by `.then` forwards its source task's reports as the same values.
* {#s-md1kno <m-7z6fjo@e9b70ff} A task returned by `.catch` forwards its source task's reports as the same values.
* {#s-rs1tv5 <m-7z6fjo@e9b70ff} A task returned by `.finally` forwards its source task's reports as the same values.
* {#s-t2inli <m-7z6fjo@e9b70ff} When a fulfillment handler returns a `Task`, the derived task forwards reports from that returned task.
* {#s-4q3653 <m-7z6fjo@e9b70ff} When a rejection handler returns a `Task`, the derived task forwards reports from that returned task.
* {#s-u1dfpy <m-7z6fjo@e9b70ff} The derived task drops forwarded reports after the derived task settles.

## Combined tasks

* {#s-rp5pqs <m-92gel0@28279aa} The static combinators accept an array of Tasks.
* {#s-3hkq7v <m-92gel0@28279aa} The static combinators accept an array of Promises.
* {#s-at9c79 <m-92gel0@28279aa} The static combinators accept an array of non-promise values.
* {#s-7kqb0f <m-92gel0@28279aa} `Task.all` settles with the corresponding `Promise.all` behavior.
* {#s-uk2ty0 <m-92gel0@28279aa} `Task.allSettled` settles with the corresponding `Promise.allSettled` behavior.
* {#s-slx02z <m-92gel0@28279aa} `Task.any` settles with the corresponding `Promise.any` behavior.
* {#s-gc8551 <m-92gel0@28279aa} `Task.race` settles with the corresponding `Promise.race` behavior.
* {#s-57q12u <m-92gel0@28279aa} A report from a `Task` member of a combined task has `task` set to its input index.
* {#s-s7mckj <m-92gel0@28279aa} A report from a `Task` member of a combined task has `report` set to the original report value.
* {#s-apzss6 <m-92gel0@28279aa} Reports from non-Task members of a combined task are not emitted.
* {#s-qh11lb <m-92gel0@28279aa} A combined task drops member reports after it settles.
