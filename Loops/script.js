// loops 

// for loop

for (let i = 1; i < 101; i++) {  // () isme ham condition likhnge ke khn se shuru krna ha khn tk krna ha aur kasie krna ha
    console.log(i)
    if(i===32){
        break; // break ksi bh loop ko jhn ham chahen whn break ki madad se rok skte hain
    }
    console.log(i)
}
for (let i = 1; i < 101; i++) {  // () isme ham condition likhnge ke khn se shuru krna ha khn tk krna ha aur kasie krna ha
    if(i===32){
        continue; // continue ki wja sse 32 print nh hoga baki pura code print hoga
    }
    console.log(i)
}
// while loop

let a = 20;  // yahan variable bnadia
while (a < 32) { // yahan condition btadi ke 32 se chote pe rokna ha
    console.log(a) // yahan print krwalia
    a++; // yahan situation btadi ke kasie jana ha whn tk
}

// do while loop

let i = 3; // yahan variable bnalia
do{ 
    console.log(i); // yahan valur print krwali
    i++; // yahan situation btadi ke kasie jana ha
}
while(i<9); // yahhan btadia ke khn tk jana ha


// reverse condition

let b = 10; // yaha btana ke b ki valuee kia ha
while(b>0){ // yahn btaya ke khn tk code chalana ha
    console.log(b); // yahan value print krwai
    b--; // yahan condition btadi ke kaise jana ha
}