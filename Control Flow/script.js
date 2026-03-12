// if else conditions

{
let rain = false;
rain = true;

if(rain){
    console.log("get umbrella")  // if the value is true this will pint
}
else{
    console.log("not need of umbrella") // otherwise this will print
}
}



{
    let num = 0;

if(num > 0){
    console.log("positive") // if the number is greater than 0 print positive 
}
else{
    console.log("negative") // otherwise print negative
}
}

// even odd condtion
{
    let num = 5;

if(num %2 ===0 ){
    console.log("even") // nmber agr even ha tw even print ho jae 
}
else{
    console.log("odd") // otherwise odd print hojae
}
}

// pass and fail condition

{
    let marks = 50;
if( marks >=40){
    console.log("pass") // agr maeks 40 ya usse zada ho tw ye print krdo
}
else{
    console.log("fail") // otherwise ye print kardo
}
}


// able for voting or not conditon
{
    let age = 8;

if( age >= 18){
    console.log("You can vote") // agr age 18 ua usse zada ha tw ye print ho jae
}
else{
    console.log("You canot vote") // otherwise ye hojae
}
}

// negative,positive,zero print 
{
    let num = -5;
if(num >0){
    console.log("postive"); // agr nmber 0 se bara ha tw postive print ho jae
}
else if(num <0 ){
    console.log("negative") // agr nmber 0 se chota ha tw negative print ho jae
}
else{
    console.log("zero") // agr nmber 0 ha tw zero print ho jae
}
}

// adult, teenager, child condition

{
    let age = 10;
if(age >=18){
    console.log("Adult")
}
else if(age >=13 && age <18){  // and && operator ka use krna zruri hota ha jb ham do value check krte hian
    console.log("Teenager")
}
else{
    console.log("Children")
}
}

// temmperature check condition

{
    let temp = 10;
if(temp >30 ){
    console.log("Hot") // agr temp 30 se zada ha tw hot print ho jae
}
else if(temp >=20 && temp <=30){
    console.log("Normal")  // agr temp 20 ya usse zada aur 30 ya use kam ha tw ye print ho jae
}
else{
    console.log("Cold") // othrwise ye print ho jae
}
}

// marks condition

{
    let marks = 80;
if(marks >=90 ){
    console.log("A+")  // agr marks 90 ya usse zada hain tw ye print krdo
}
else if(marks >=75 && marks <90){
    console.log("A")  // agr marks 75 ya usse zada par 90 se kam hain tw ye print krdo
}
else if(marks >=60 && marks <75){
    console.log("B")  // agr marks 60 ya usse zada par 75 se kam hain tw ye print krdo
}
else{
    console.log("Fail")  // otherwise ye print kardo
}
}

// switch conditions

// day condition

{
    let dayNumber = 7;
 switch (dayNumber){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thrusday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
 }
}

// color condition

{
    let fruits = "grapes";
switch(fruits){
    case "banana":
        console.log("Yellow");
        break;
    case "apple":
        console.log("Red");
        break;
    case "grapes":
        console.log("Purple");
        break;
    case "orange":
        console.log("Orange");
        break;
    case "watermelon":
        console.log("green");
        break;
    default:
        console.log("Unknown Color");
}
}