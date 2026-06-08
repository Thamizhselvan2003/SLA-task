const marks={
    tamil:89,
    english:48,
    maths:60
}
let total=0;

for(let key in marks){
    total+= marks[key]
}

console.log(total);