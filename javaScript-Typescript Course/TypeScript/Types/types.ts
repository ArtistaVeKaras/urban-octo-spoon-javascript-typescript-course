// Types in TypeScript

type Person = {
    name: string;
    age: number;
};

type Postion = "Manager" | "Developer" | "Designer";

type Colleague = {
    name: string;
    age: number;
    position: Postion;
    greetBack?: Function;
};

const myColleague: Colleague = {
    name: "John Doe",
    age: 30,
    position: "Developer"
};

const myOtherColleague: Colleague = {
    name: "Alice Johnson",
    age: 28,
    position: "Manager",
    greetBack: () => {
        console.log("Hello, colleague!");
    }
}
function greetColleague(colleague: Colleague) {
    console.log(`Hi, ${colleague.name}! You are a ${colleague.position}.`);
    if (colleague.greetBack) {
        colleague.greetBack();
    }
};

greetColleague(myColleague);
greetColleague(myOtherColleague);