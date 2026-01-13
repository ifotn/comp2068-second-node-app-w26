function createGreeting() {
    const greeting = 'Hello';
    function setMessage(name) {
        return `${greeting} ${name}`;
    }
    //console.log(setMessage);
    return setMessage('Ralph');
}
const greeter = createGreeting();
console.log(greeter);
