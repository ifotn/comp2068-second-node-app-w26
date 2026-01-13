function parentFn(): void {
    const message: string = 'Hi, I am the parent';

    // try accessing parent var in child fn
    function child(): void {
        console.log(message);
    }

    // invoke child fn
    child();
}

// invoke parent fn
parentFn();