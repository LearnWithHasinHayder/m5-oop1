const Account = {
    balance: 0,
    addBalance: function (newBalance) {
        this.balance = this.balance + newBalance
    },
    getBalance: function(){
        return this.balance
    },
    withdraw(amount){
        if(amount>this.balance){
            console.log("Insufficient Fund")
            return;
        }
        this.balance -= amount
    }
}

// const hasinsAccount = Account
// const johnsAccount  = Account

Account.addBalance(100)
Account.withdraw(50)
console.log(Account.getBalance())
Account.withdraw(50)
console.log(Account.getBalance())
Account.withdraw(50)
console.log(Account.getBalance())