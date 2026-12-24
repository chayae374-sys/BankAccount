function menu(){
    console.log(`
        1. Create Customer
        2. Show Customers
        3. Deposit
        4. Withdraw
        5. Search Customer
        6. Close Account
        7. Show Statistics
        8. Transfer Money
        9. exit
    `)
}

function showOneCustomer(customer){
    console.log(`
id: ${customer.id}
name: ${customer.fullName}
AcountType: ${customer.AccountType}
balance: ${customer.balance}
isactive:  ${customer.isActive}`)
}

function showAllCustomers(customers){
    for (const c of customers) {
        showOneCustomer(c)
    }
}

function showStatistics(customers){
    const totalCustumers = customers.length
    const active = customers.filter((c) => c.isActive).length
    const totalmoney = customers.reduce((a,v) => a + v.balance,0)
    const avrBalance = totalmoney / totalCustumers
    const balance = customers.map((c) => c.balance)
    const highBalance = Math.max(...balance)
    console.log(`
        ===== Statistics =====
        Total Customers: ${totalCustumers}
        Active Accounts: ${active}
        Total Money: ${totalmoney}
        Average Balance: ${avrBalance}
        Highest Balance: ${highBalance}`)
}

export {menu,showOneCustomer,showAllCustomers,showStatistics}
