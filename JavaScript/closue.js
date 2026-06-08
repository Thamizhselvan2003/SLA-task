function outer(){
    let count=0;

    return function inner(){
        count++;
        console.log(count)
    }
}
let total=outer();
total();
total()



function bank(){
    let amount=1000;

   return function inner(){
        amount+=500;
        console.log(amount)
    }
}
let deposit=bank();
deposit();
deposit();
