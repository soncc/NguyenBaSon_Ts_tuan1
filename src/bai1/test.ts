import { BankAccount } from "./BankAccount"
import { Book } from "./Book"
import { Car } from "./Car"
import { Person } from "./Person"
import { Rectangle } from "./Retangle"
import { Student } from "./Student"
var person = new Person("Son", 11)
var student = new Student(person, "DHKTPM18CTT")

student.displayAll()



const car = new Car("Toyota", "Camry", 2022);
car.showInfo();

const rect = new Rectangle(10, 5);
console.log("Area:", rect.area());
console.log("Perimeter:", rect.perimeter());

const account = new BankAccount(1000);
account.deposit(500);
account.withdraw(300);
console.log("Balance:", account.balance);

const book = new Book("Clean Code", "Robert C. Martin", 2008);
console.log(`Title: ${book.title}, Author: ${book.author}, Year: ${book.year}`);

