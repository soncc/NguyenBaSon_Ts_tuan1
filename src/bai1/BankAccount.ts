export class BankAccount {
    constructor(public balance: number) {}
    deposit(amount: number): void {
        this.balance += amount;
    }
    withdraw(amount: number): void {
        if (amount <= this.balance) this.balance -= amount;
        else console.log("Insufficient funds");
    }
}