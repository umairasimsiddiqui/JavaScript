// reverse condition

for(let i =10; i>0; i--){
    console.log(i)
}

// normal condition

for(let i =1; i<=10; i++){
    console.log(i)
}

// break condition

for(let i =1; i<=10; i++){
    if(i===6)
        break;
    console.log(i) 
    
}

// continue condition

for(let i = 1; i<=10; i++){
    if(i===5)
        continue;
    console.log(i)
}

// even nmber condition

for(let i = 1; i<=20; i++){
    if(i%2 === 0){
        console.log(i)
    }
}

// odd nmber printing

for(let i = 1; i<=15; i++){
    if(i%2 !=0){
        console.log(i)
    }
}
// same thing with while

{
    let i = 1;
    while(i<=15){
        i++;
        if(i%2 !=0){
            console.log(i)
        }
    }
}

// multiplication 

for(let i = 1; i<=10 ; i++){
    console.log(`5 * ${i} = ${5*i}`); // jb bh $ interpolation use krenge tw `` ka use hoga
}

// sum of the number
{
let sum = 0;
for(let i = 1; i<101; i++ ){
    sum = sum + i
}
    console.log(sum)
}

// sum skip break condition

{
    for(let i = 1; i<101; i++){
        if(i> 40)
            break;
        if(i%7 ===0)
            continue;
        console.log(i)
    }
}

// yaha 5 ka table bh chalayya 39 pe break bh kia aur 7 ke disivile ko skip bh kia

let sum = 0;
for(let i = 1; i<51; i++){
    if(i%5 ===0)
        console.log(`5 * ${i/5} = ${i *5}`)
    if(i>40)
        break;
    if(i%7 ===0)
        continue;
    sum = sum +i;
}
console.log(sum)

