function createReateLimiter(limit: number): any {
    // default 0 - no attempts made to start
    let calls: number = 0;

    return(): void => {
        if (calls >= limit) {
            console.log('Rate limit exceeded');
            return; // don't do anything
        }

        calls++; // log new call attempt
        console.log(`Method call # ${calls}`);
    }
}

// invoke rate limiter w/multiple calls
const limiter: any = createReateLimiter(3);

limiter();
limiter();
limiter();
limiter();