function abcd (){
    // isko ham bolte hain function decleration ya statement
}

let a = function () {
    //  isko ham function expression kehte hain
}

let fnc = ()=>{
    // fat arrow function ya kehlo arrow function
}


function sum(v1) {
    console.log(`${v1} nach raha ha`);
}
sum("ghoda")
sum("ghada")
sum("hathi")
sum("kutta")

// default parameter function

function sum (v1 =0 , v2 =0 ) {  // yahan mene parameters ki value ko 0 set krdia
    console.log(v1 + v2); // yahan print krwalia
    // iska output zero hoga q ke parameters ki value ko 0 set kia ha
}
sum() // arguments me value set nh ki


// rest function

function abcd(a,b,...val) { // jab kfi sare arguments hon tw itne hi parameters bnte ha uuse bachne ke liye ... ka use karte hain
    console.log(a,b,val); // ab yahan a ki value 1 b ki 2 baki rest sare val me chle jaenge arry me
    
}
abcd(1,2,23,4,6,8) // yaha zada arguments hain paarameter ke hisaba se


// return function

// return ka mtlb ha jhn se aya ha whin chlaja  

function ab(v1) {  // yaha function banya nam dia ab ka parameter set krdia
    return 12 + v1; // yahan return krwaya 12 ko aur usme v1 ko + krdia
}

let val = ab(2); // yahan function ko call ki variable  ke ander
console.log(val); // yahan print kia variable ko


// early return 

function age(age) { // yahan function bnaya parameter set kia
    if(age <18) // if ki condition btai
    return "too young"; // agr chota ha tw ye print krdo 
    return "Welcome!"; // wrna ye

    
}
console.log(age (20)); // yahan print krwae age bh btadi
console.log(age (17));  // yahan print krwae age bh btadi

// first class function

// first class function ko value ki trhn use kar skte hain
//  variable me save kr skte hain aur sth hi sth dusre function se return kartskte hain

let p = function chacha(val) { // ik variable bnaya jisme function add kia name dia aur parameter
    console.log(val); // yahan print krwaya parameter ko
    
};
p("hey"); // yahan function ko call di yd rhe jb variable mee function banate hain tw use call
         // variable se karte hain nw ke function name se

function chachi(val) { // yahan ik function bnaya chachi name ka parameter bh dedia
    val();
}

chachi(function () { // yahan function ko call krke usme ik aur function banaya lkn name nh dete
    console.log("kaise ho") // idher kasie ho ko print krwaya 
})

//  higer order function

// is trhn ka function jo return kare ik function kia accpt kre ik function apne parameter mne

function guddu(val) { // yahan function bnaya parameter  dai
    val();  // us function ko call kr rha ha
}

guddu( function () { //  argument me ik function run krdia
    console.log("bye"); // is function me bye ko print krwa dia
    
})

function lalla(val) { // yhn function bnaya lalla nam ka parameter set kia
    return function () { // function me return function krwa dia 
        console.log("lalla khn ja rhe ho");
        
    }
    
}
lalla()() // function ko call kia dusra bracet function ke ande ke function ko call krne ke liye

//  pure functions

// ise function jo ksi  bh bhr ki value ko chnge nw kren apnpe kam se kam rkhen 

let ammi = 12; // ye ik variable ha

function hui(val) { // yahan function bnaya uska prameter set kia 
    console.log("hi");   // is function me hi print kia
}
hui(); // idher call ki functtion ko

// impure funtions

// aise function jo ksi bh bhr ki value ko chnge krden 

let abba = 12; // variable bnaya value di

function haha(val) { // function bnaya paarameter name set kia
    abba++; // yahan variable ki value chnge krdi one add krdia
    
}
haha(); // function ko call ki
console.log(abba); // variable ko print kia tw value chnge ho gye

// closure function

// aik asia function jo return kre ik aur funtion aur return hone wala function hamesha
// use kre apne parent function ke variable ko

function matKar() { // function bnayaa
    let a = "hello"; // isme ik variable ko ad kia
    return function () { // usi function me ik aur function bnaya 
        console.log("Umair " + a); // isme parent ke variable ko acces kia
        
    }
}
matKar()(); // yahn function ko call ki 

// lexical scooping 

// ik function ke ander kisi bh variables ko access krne ka rule hota ha ke wo function khn
// define hua tha uske parent  functions uske ander ke fucntion ke variables ko access kar skta ha

function abc(params) { // ik function bnaya abc nam ka
    let a = 2; // iske ander ik variable bnaya jo pure abc  function ke ander access kar skta ha 
    function def(params) { // abc function  ke ander ik def funciton bnaya 
        let b = 34; // iske ander ka variable pure def function ke liye acces kar skta ha
        function ghi(params) { // def me ik ghi function bnaya 
            let c = 23; // iske ander ik variable bnaya jo pure ghi function ke liye access kar skta ha
            
        }
    }
}

// iife

// aisa function jo foran bnte hi call ho jae

(function name(params) {  // yahan function bnaya aaur bnate hi call bh krdia
    
})() // yahan isko foran call bh krdia  