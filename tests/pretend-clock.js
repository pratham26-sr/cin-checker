// A pretend clock for tests about waiting. The test itself moves it forward, so 12 seconds pass in a
// moment, and a busy computer cannot make anything late. Not a test file: the tests import it.

import assert from "node:assert/strict";
import { syncBuiltinESMExports } from "node:module";

const STEP_MS = 10;

// Runs work() on the pretend clock until it is done. Gives its result, and how many pretend
// milliseconds it took. The clock starts at 0, so inside work() Date.now() is the time since the start.
export async function onPretendClock(t, work) {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
  syncBuiltinESMExports(); // or the wait() that src/register.js imports from Node would use the real clock
  try {
    let took = null;
    const finish = () => { took = Date.now(); };
    const result = work();
    result.then(finish, finish);
    while (took === null) {
      await new Promise(setImmediate); // lets everything happen that is due at this moment
      assert.ok(Date.now() < 60_000, "still not done after 60 pretend seconds");
      t.mock.timers.tick(STEP_MS);
    }
    return { result: await result, took };
  } finally {
    t.mock.timers.reset();
    syncBuiltinESMExports();
  }
}
