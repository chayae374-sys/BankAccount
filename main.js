import { question,keyInSelect } from "readline-sync";
import {menu,showOneCustomer,showAllCustomers,showStatistics} from "./display.js"

function getValue(msg,validation){
    let valid = false;
    while (!valid){
        const value = question(msg)
        if (validation(value)) return value
    }
}

function getCustomerData(){
    const fullName = getValue("enter your fullName \n",(name) => name.length > 0 ? name : console.log("Try again!"))
    const req = ["Regular","Premium","Student"]
    let AccountType = keyInSelect(req,"choose: \n")
    AccountType = req[AccountType]
    const balance = Number(getValue("enter a balance: \n",isPositive))
    return {fullName,AccountType,balance}
}

function isPositive(num){
    if (num.trim() === ""){
        console.log("input cannot be empty!")
        return false;
    }
    const validNumber= Number(num)
    if (Number.isNaN(validNumber)) {
        console.log("enter only a number!")
        return false;
    }
    if (validNumber < 0){
        console.log("enter only a positive number!")
        return false;
    }
    return true
}

function bilderCustomer(){
    let id = 0
    function createCustomer(customer){
        console.log("Customer created successfully")
        return {id: ++id,...customer,isActive: true}
    }
    return createCustomer
}

function isExistsById(id,customers){
    const exists = customers.find((c) => c.id == id )
    if (exists) return exists
    return false
    }

function deposit(customers){
    const id = getValue("enter id: \n",isPositive)
    if (isExistsById(id,customers)){
    const amount = Number(getValue("enter an amount!! \n" , isPositive))
    for (const c of customers) {
        if (c.id == id){
            if (! c.isActive) return "account not acticve"
            else (c.balance += amount)
            return "Deposit completed successfully"
        }
    }
    }
    return "customer not exists"
}

function withdraw(customers){
        const id = getValue("enter id: \n",isPositive)
    if (isExistsById(id,customers)){
    const amount = Number(getValue("enter an amount!! \n" , isPositive))
    for (const c of customers) {
        if (c.id == id){
            if (! c.isActive) return "account not acticve"
            else if (c.balance < amount) return "not enough money"
            else (c.balance -= amount)
            return "Withdraw completed successfully"
        }
    }
    }
    return "Withdraw failed: insufficient balance"
}

function findCustomer(customers){
    const req = ["search by ID","search by NAME"]
    const userChoose = keyInSelect(req,"choose: \n")
    switch (userChoose) {
        case 0:
        const id = getValue("enter id: \n",isPositive)
        const found =isExistsById(id,customers)
        if (found) {showOneCustomer(found)
            return
        }   
        else (console.log("customer not found"))
            break;
        case 1:
            const name = getValue("enter your fullName \n",(name) => name.length > 0 ? name : console.log("Try again!")).toLowerCase()
            for (const c of customers) {
                if (c.fullName.toLowerCase() == name) {
                    showOneCustomer(c)
                    return
                }
            }
            console.log("customer not found ! ")
            break;
    }
}

function closeAccount(customers){
    const id = getValue("enter id: \n",isPositive)
    const found =isExistsById(id,customers)
    if(found) {found.isActive = false 
        return "Account closed successfully"
    }
}

function transferMoney(customers){
    const sourceId = getValue("enter source id",isPositive)
    const foundSource = isExistsById(sourceId,customers)
    let amount = 0
    if (foundSource) {
        if (! foundSource.isActive) return "account not active"
        amount = Number(getValue("Enter amount: \n",isPositive))
        if (foundSource.balance < amount) return "not enough money"
    }
    else return "source account not exists"
    const targetId = getValue("enter target id",isPositive)
    const foundTarget = isExistsById(targetId,customers)
    if (foundTarget){
        if (! foundTarget.isActive) return "account not active"
    foundSource.balance -= amount;
    foundTarget.balance += amount;
    return "the transfer successfully"
    }
    return "target account not exists"
}

// function main(){
//     let exit = false
//     let customers = []
//     const createCustomer = bilderCustomer()
//     while (! exit){
//     menu()
//     const choice = question("choose an option: \n")
//     switch (choice) {
//             case "1":
//                 const userInput = getCustomerData()
//                 const showBilder = createCustomer(userInput)
//                 customers.push(showBilder)
//                 break
//             case "2":
//                 showAllCustomers(customers)
//                 break
//             case "3":
//                 const msg1 = deposit(customers)
//                 console.log(msg1);
//                 break
//             case "4":
//                 const msg2 = withdraw(customers)
//                 console.log(msg2)
//                 break
//             case "5":
//                 findCustomer(customers)
//                 break
//             case "6":
//                 console.log(closeAccount(customers))
//                 break
//             case "7":
//                 showStatistics(customers)
//                 break
//             case "8":
//                 console.log(transferMoney(customers))
//                 break
//             case "9":
//                 exit = true
//                 break;
//             default:
//                 console.log("invalid option")
                
//         }
//     }
// }
// main()













































// function validateUser(user){
//     if (!user.email || !user.name){
//         throw new Error("invalid");
//     }
// }
// function normalizeUser(user){
//     return{
//         ...user,
//         email: user.email.toLowerCase().trim(),
//         createAt: new Date().toISOString()
//     };
// }
// function logNewUser(user){
//     console.log(`new user: ${user.name}`);
// }
// function processUser(user){
//     validateUser(user);
//     const normalizeUser = normalizeUser(user);
//     logNewUser(normalizeUser);
//     return normalizeUser;
// }

// function getEditorUsers(users,role){
//     return users
//     .filter(u => u.active && u.role === role)
//     .map(u => ({ id: u.id, name: u.name}));  
// }

// function processOrder(order){
//     if (!order) return "no order";
//     if (!order.items || order.items.tength === 0) return "no items";
//     if (!order.user || !order.items.isActive) return "user inactive";
//     return "processing order"
// }







