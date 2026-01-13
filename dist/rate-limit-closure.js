function createReateLimiter(limit) {
    // default 0 - no attempts made to start
    let calls = 0;
    return () => {
        if (calls >= limit) {
            console.log('Rate limit exceeded');
            return; // don't do anything
        }
        calls++; // log new call attempt
        console.log(`Method call # ${calls}`);
    };
}
// invoke rate limiter w/multiple calls
const limiter = createReateLimiter(3);
limiter();
limiter();
limiter();
limiter();
