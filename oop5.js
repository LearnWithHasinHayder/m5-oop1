
class Account{
    #balance = 0
    constructor(amount){
        this.#balance = amount
    }
    getBalance(){
        return this.#balance
    }
    deposit(amount){
        this.#balance += amount
    }
    withdraw(amount){
        if(amount>this.#balance){
            console.log("Insufficient Fund")
            return;
        }

        this.#balance -= amount
    }
}

const hasinsAccount = new Account(1000)
hasinsAccount.deposit(500)
console.log(hasinsAccount.getBalance())


hasinsAccount.withdraw(400)
console.log(hasinsAccount.getBalance())


hasinsAccount.withdraw(2000)
console.log(hasinsAccount.getBalance())