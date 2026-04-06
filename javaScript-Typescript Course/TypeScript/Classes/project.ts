class Project {

    // Fields
    name: string
    budget: number

    // Constructor
    constructor(name: string, budget: number) {
        this.name = name;
        if (budget) {
            this.budget = budget;
        } else {
            this.budget = 100000;
        }
    }

    // Methods
    printBudget() {
        console.log(`The budget for project ${this.name} is ${this.budget}.`)
    }
}

const project1 = new Project("Project Alpha", 100000);
project1.printBudget();
const defaultProject = new Project('Default Project', 50000);
defaultProject.printBudget();