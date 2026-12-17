"use strict";
function greetUser(user) {
    return 'Ahoj ${user.name}!';
}
console.log(greetUser({ id: 1, name: "Matyas", role: "admin" }));
