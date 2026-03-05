let customers = [
  {
    id: 1,
    name: "Gayathri",
    balance: 500,
    transactions: [],
  },
  {
    id: 2,
    name: "Sahithi",
    balance: 500,
    transactions: [],
  },
];
function deposit(id,amount){
  customers = customers.map((customer) => {
    if (customer.id === id) {
      return {
        ...customer,
        balance: customer.balance + amount,
        transactions: [
          ...customer.transactions,
          {
            type: "credit",
            amount: amount,
            date: Date.now(),
          },
        ],
      };
    } else {
      return customer;
    }
  });

}
function withdraw(id,amount){
  customers = customers.map((customer) => {
    if (customer.id === id ) {
      if (customer.balance < amount){
        console.log("Insufficient Balance");
      }
      return {
        ...customer,
        balance: customer.balance - amount,
        transactions: [
          ...customer.transactions,
          {
            type: "debit",
            amount: amount,
            date: Date.now(),
          },
        ],
      };
    } else {
      return customer;
    }
  });

}
function checkBalance(id){
  const customer = customers.find((customer) => customer.id === id);
  console.log(customer);
}
function showTransactions(id){
  console.log(customers.find((customer)=>{
    return customer.id === id;

  }))
}
deposit(1,1000);
withdraw(2,50);
checkBalance(1);
showTransactions(1);