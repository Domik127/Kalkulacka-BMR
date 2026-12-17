interface User {
    id: number;
    name: string;
    role: 'admin' | 'user';
}

function greetUser(user: User): string {
    return 'Ahoj ${user.name}!';
}

const user1: User = {
    id: 2,
    name: "Michal",
    role: "user"
}

const oddil = document.getElementById("oddil") as HTMLDivElement | null;
oddil?.textContent = greetUser(user1)
console.log(greetUser({ id: 1, name: "Matyas", role: "admin"}));