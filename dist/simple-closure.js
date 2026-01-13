"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function parent() {
    const message = 'Hi, I am the parent';
    // try accessing parent var in child fn
    function child() {
        console.log(message);
    }
    // invoke child fn
    child();
}
// invoke parent fn
parent();
//# sourceMappingURL=simple-closure.js.map