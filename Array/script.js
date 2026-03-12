// jo bh chz [] in brackets ke ander hoti ha wo arrray hoti h array ik time pe kafi sari 
// values hold kar skta ha 

let arr = [1,2,3,4,5] // jaise yahan arr nam ke variable me array bnake usme multiple values dedin

arr [2] = 4; // is trhn se ham koi bh value ko ubdate kar skte hain arr [2] mtlb 3rd value q ke
// array 0 se shuru hota ha nw ke 1 se

arr.push(300) // yahnh variable ke last me ik value aur ad ho gye 300 ki

arr.pop() // pop mtlb ik value htana  last ki value hat jaegi jo 300 push ki thi wo hat gye

arr.shift() //  shift shuru ki value ko hata deta ha shuru ki value hat jaegi 1 hat gya

arr.unshift(2) // unshift starting me koi bhh value add karta ha jaise yahn 2 add kia

arr.splice(2,1) // splice ka mtlb hota ha khn se kitni value htani ha (2,1) mtlb 2nd index se aik value htado yahan se 3 hatgya

let newarr = arr.slice(0,3) // slice hmare new variable me chnge lata ha (0,3) mtlb ha arr me se 0th index se 2th index tk ki value newarr me dedo pr orginal arr wesi rhega

arr.reverse() // reverse hmare arr ko reverse krdetta ha mtlb ke agr [1,2,3] tha tw [3,2,1] ho jaega

arr.sort(function hi(a,b) { // sort hamesha aik function ke ander bnta ha ye array ko sort krne ke liye use hota h mtlb accending ya decending 
                            // a-b mtlb accending order b-a mtlb decending order yahab arrray accending order me sort ho gya
    return a-b; 
})

arr.forEach( function (val) { // forEach ka mtlb h har ik ke liye ye bh function accept krta ha idher ik function bnaya 
    console.log(val+5)      // idher condtion btai ke val me 5 plus krdo iska mtlb h arr ke har value me 5 add kardo q ke ye function har ik value ke liye run hoga
})  
    
let newarrr = arr.map(function (val) { // map tab use hotaa ha jb apko naya array bnana ha prichle array data ke basis pe yah n function bnaya
    return 12;  // is function me return kia 12 iska mtlb ke arr ke ander jitne bh values the ab itne hi newarrr me honge pr sbki value 12 hogi 
}) 

let array = [1,2,3,4,5,6,7,8,9,10] // ye array hha 
 let newarray = array.filter( function name(val) { // filter ka mtlb hota h ke retrun me koi boolean value ho mtlb true ya false
    if(val > 3) return true;  // yahan condtion me bola val ki value 3 se bari ho tw true return krdo mtlb ke jo jo value 3 se bari ha newarray me dedo
})

let a = [1,2,3,4,5,6,7,8,]

let newa = a.reduce(function (accumulator,val) { // reduce ka mtlb hota ha ke pure array ko reduce krke final value dedo parameter me ik accumulatoe ha aur ik val accumulator ki valur 0 ha
    return accumulator + val   // condition me kia bola ke return krdo accumulator + val accumulator ki value 0 thi usme val jordo val ki pehli value 1 thi mtlb accumulator + 1 ab jo accumulator ki value hogi wo accumualtor me uper save ho jaegi jb functoin dubara chlega tw accumulator ki value 1 hogi aise ye process chlata rhega
}
,0); // yaha acccumualtor ki value btadi 


let b = [1,2,3,4,5,6,7,8]

let newb = b.find(function (val) { // find ka 
    return val  === 2;
    
}) 

let c = [23,54,76,87]

let newc = c.some(function (val) {
    return val>85;
    
})

let d = [23,54,76,87]

let newd = d.every(function (val) {
    return val>10;
    
})

// destructureing 
// destucturing se ham ksi bh array se koi bh value ko bhr nikal ke variable me save kr lete haain
let e = [1,2,3,4,5,6]; // yahan variable banaya e nam ka usme array bnae

let [f, g ,h ,, i] = e; // yahan f ke ander 1 g me 2, h me 3, i ne 5 save krliye  ab jb bh inki value puchnge tw ajaengi
 

// spread operator

let um = [1,2,3,4,5,6,7,8,]; // yahn variable bnaya usme array add kiye
// ab agr ksi aur variable ko same value deni had mtlb ye hi copy krni ha tw agr 
// let ade = um krke copy karte tw uski refrence value ajati tw agr koi chnges aade me krte tw um m bh
let ade = [...um];
// ... spread operator se agr value copy ki jaegi tw jo chnges ade me honge wo um me nh honge wo wesi rehnge