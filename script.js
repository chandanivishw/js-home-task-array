// part - 1
// 1. sum of numbers
let numbers = [5,10,15,20,25];
let sum = numbers.reduce((a,b)=> {return a+b });
console.log("Sum of all numbers : "+sum);
// another way using loop
let numSum = 0 ;
for(let i = 0 ;i<numbers.length ; i++){
    numSum += numbers[i];
}
console.log("Sum of all numbers : "+numSum);

// 2.find maximum and minimum
let num = [12,3,22,7,18];
let minNum = Math.min(...num);
let maxNum = Math.max(...num);
console.log("Minimum numbers : " +minNum);
console.log("Maximum numbers : " +maxNum);

// 3. Double each element of array using map()
let num1 = [1,2,3,4] ;
let doubleOfNum1 = num1.map(n=>n*2);
console.log("Double of num1 : " +doubleOfNum1);

// 4. filter odd numbers
let marks = [10,15,20,25,30,17];
let oddMarks = marks.filter(n => n%2 !== 0);
console.log("Odd marks using filter() : " + oddMarks);

// 5. use fill() & copyWithin()
let num2 = [1,2,6,8,7,5];
let fillNum = num2.fill(9,1,4); // first include & last index not include
console.log("fillNum : " + fillNum);

let num3 = [1, 2, 3, 4, 5];
console.log("num3 Before using copyWithin() : " + num3);
num3.copyWithin(0, 3, 5);  // copies [4, 5] to start first not include & last index include
console.log("num3 after using copyWithin() : " + num3); 

// part - 2
// 6. log button text on click 
let buttons = document.getElementsByTagName("button");
for(let btn of buttons){
    btn.addEventListener("click",()=>{
        console.log(btn.textContent);
    });
}

//  7.highlght list items 
let li = document.getElementsByTagName("li");
for(let l of li){
    l.addEventListener("click",()=>{
    l.classList.add("highlight");
    // setTimeout(()=>{
    //     l.classList.remove("highlight");
    // },200)
    });
}

// 8. count characters in paragraphs
let para = document.querySelectorAll("p");
let count = 1;
for(let p of para){
    console.log("Paragraph " + count +" has " + p.textContent.length +" characters. ");
    count++;
}

//  9.toggle Div Visibility 
// let div = document.querySelectorAll("div");
// for( let d of div ){
//     d.addEventListener("click",()=>{
//         d.classList.toggle("toggle-style");
//         setTimeout(()=>{
//          d.classList.toggle("toggle-style");
//         },200);
//     });
// }
let divs = document.querySelectorAll("div");
for (let d of divs) {
    d.addEventListener("click", () => {
        d.style.display = (d.style.display === "none") ? "block" : "none";
    });
}


// 10.collect textcontent into array 
let arrayList = [];
for(let a of li){
  arrayList.push(a.textContent);
  
}
  console.log("lists in array : "+ arrayList);




