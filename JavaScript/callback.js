function callback(name,cb){
    console.log("heloo"+name);
    cb();

}
 function inner(){
    console.log("welcome")
}
callback("thamizh",inner)

