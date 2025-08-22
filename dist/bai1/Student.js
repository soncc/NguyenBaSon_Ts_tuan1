"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
const Person_1 = require("./Person");
class Student extends Person_1.Person {
    constructor(person, grade) {
        super(person.name, person.age);
        this.grade = grade;
    }
    displayAll() {
        this.displayInfo();
        console.log(`Grade : ${this.grade}`);
    }
}
exports.Student = Student;
