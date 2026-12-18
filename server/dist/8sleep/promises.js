// This was copied straight from the @eight/promises packages
// I was concerned they might remove the packages from npm if they want to prevent people from researching free-sleep
//
// So I made a copy of their packages here, so we don't depend on being able to install
// @eight/promises && @eight/promise-streams
/** Wraps a Node-style callback function in a Promise. */
export function toPromise(func) {
    return new Promise((resolve, reject) => {
        func((err, result) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(result);
            }
        });
    });
}
/** Resolves after the given delay. The returned promise can be cancelled early, resolving it immediately. */
export function wait(milliseconds) {
    let timer;
    let resolveWait;
    const ret = new Promise(res => {
        timer = setTimeout(res, milliseconds);
        resolveWait = res;
    });
    return Object.assign(ret, {
        cancel: () => {
            clearTimeout(timer);
            resolveWait?.();
        },
    });
}
