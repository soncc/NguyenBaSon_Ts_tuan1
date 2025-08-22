import { Person } from "./Person";

export class Student extends Person{
    grade : string

    constructor(person : Person, grade : string){
        super(person.name,person.age)
        this.grade = grade
    }

    displayAll() : void {
        this.displayInfo();
        console.log(`Grade : ${this.grade}`);
    }
}