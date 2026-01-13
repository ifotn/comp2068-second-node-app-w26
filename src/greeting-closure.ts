function createGreeting(): string {
    const greeting: string = 'Hello';

    function setMessage(name: string): string {
       return `${greeting} ${name}`;
    }

    //console.log(setMessage);
    return setMessage('Ralph');
}

const greeter = createGreeting();
console.log(greeter);

