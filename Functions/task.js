function add(a,b) {
    console.log(a + b);
    
}
add(5,6);

function name(a) {
    if( a % 2 === 0)
        console.log("even number");
    else console.log("odd number")
        
}
name(4);

function square(num) {
    return num*num
}
console.log(square(6));

function printNum() {
    for(i= 1; i<11; i++)
        console.log(i)
}
printNum();

function findLarge(a,b) {
    if( a>b) {return a;}
    else {return b;}
}
console.log(findLarge(5,6));

    function countDown(){
        for(let i = 5; i>0; i-- )
            console.log(i)
    }
    countDown();

let multiply = (b,n)=>{
    console.log(b*n)
}
multiply(3,4);


function printTable(n){
    for( let i =1; i<=10; i++){
        console.log(`${n} * ${i} = ${n*i}`)
    }
}
printTable(6);

function sumTon(n){
    let sum = 0;
    for(let i= 1; i<=n; i++){
        sum = sum +i;
    }
    console.log(sum);
    
}
sumTon(9);

function evenOddTalbe(n) {
    for(let i = 1; i<=n; i ++){
        if(i %2 === 0){
            console.log(i + " is even");
        }else{
            console.log(i + " is odd")
        }
    }
    
}
evenOddTalbe(5);

function printNum(n) {
    for( let i =1; i<=n; i++)
        console.log(i)
}
printNum(7);

function printEven(n) {
    for( let i =1; i<=n; i++)
        if(i%2===0){
            console.log(i)
        }
}
printEven(10);

let count = 0
function totalEven(n) {
    for( let i =1; i<=n; i++){
        if(i % 2 === 0)
        count =    count +1
    }
    return count;
}
console.log(totalEven(100))

function largeNum(a,b,c) {
    if(a>b && a>c){
        return a;
    }
    else if(b>a && b>c){
        return b;
    }
    else{
        return c;
    }
    
}
console.log(largeNum(233,95,72))

let total = 0;

function oddNum(n) {
    for(let i = 1; i<=n; i++)
        if(i%2 !==0)
        total   = total +1;
        return total;   
    
}
console.log(oddNum(12));