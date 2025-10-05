//1

// var x=5;
// x=x++;
// console.log(x);

//2-------------------------------------------------------

// x=17;
// if (x%3==0 && x%4==0)
//     {
//     console.log(true);
// }
//     else{
//         console.log(false)
//     }


//3-------------------------------------------------

// var x=5;
// var y=10;
// if (y>x){
//     console.log("max is: " +y);
// }
// else if (x>y){
//     console.log("max is: " +x);
// }

// else{
//     console.log("x==y");
// }


//4-------------------------------------------------

// var x=-5;
// if(x<0){
//     console.log("negative")
// }
// else if(x>0){
//     console.log("positive")
// }
// else{
//     console.log("equl zero")
// }

//5---------------------------------------------------------

// const x= +window.prompt("enter the first number");
// const y= +window.prompt("enter the secound number");
// const z= +window.prompt("enter the third number");

// let max=x;
// let min=x;


// if(y>max){
//     max=y;
// }
// if(min>y){
//     min=y;
// }
// if(max<z){
//     max=z;
// }
// if(min>z){
//     min=z;
// }
// console.log('maximum Numder is: ' +max)
// console.log('minimum Numder is: ' +min)

//6-----------------------------------------------------

// const x=window.prompt("enter the number")

// if(x%2==0){
//     console.log("this number is oven")
// }
// else{
//     console.log("this number is odd")
// }

//8---------------------------------------------------

// const letter=window.prompt("inter the letter") ;
// if(letter=="a"){
//     console.log("vowal");
// }
// else if(letter=="e"){
//     console.log("vowal");
// }
// else if(letter=="i"){
//     console.log("vowal");
// }
// else if(letter=="o"){
//     console.log("vowal");
// }
// else if(letter=="u"){
//     console.log("vowal");
// }
// else {
//     console.log("consonant");
// }

//9---------------------------------------------------

// const input=window.prompt("inter your number")
// const n = parseInt(input , 10);
// if (isNaN(n)){
//     alert("not valid number");
// }
// else{
//     for(i=0 ; i<=n ; i++){
//         console.log(i);
//     }

// }
// console.log("numbers is: " +number);

//10-------------------------------------------------

// const input=window.prompt("enter the number");
// const n=parseInt(input,10);
// let output="";
// if (isNaN(n)){
//     alert("not valid number");
// }
// else{
    // for(let i=0 ;i<=12 ; i++)
    // {
    //     output+= i+"x" +n+"="+(i*n);
    //     if (i < 12) {
    //         output += "\n";
    //     }
    // }

// }
// alert("Multiplication Table for " + n + ":\n"+ output)
// console.log("Multiplication Table for " +n+ ":\n" +output)

//11--------------------------------------------------------------------

// const input=window.prompt("enter the number");
// const n=parseInt(input,10);
// let output="";
// if (isNaN(n)){
//     alert("not valid number");
// }
// else{
//     for(i=1 ;i<=n ; i++){
//         if(i%2===0){
//             output +=i +"\n";
//         }
//     }
// }
// console.log("even number is " +n+":\n"+output);

//12-------------------------------------------------------

// const x=parseInt(window.prompt("enter the number"));
// const y=parseInt(window.prompt("enter the number"));
// let output="";
// output+=x**y;
// console.log("power number is " +x+"^"+y+":\n"+output);

//12---------------------------------------------------

// const x1=parseInt(window.prompt("enter the number1"));
// const x2=parseInt(window.prompt("enter the number2"));
// const x3=parseInt(window.prompt("enter the number3"));
// const x4=parseInt(window.prompt("enter the number4"));
// const x5=parseInt(window.prompt("enter the number5"));
// let totalMarks="";
// let average="";
// let percentage="";

// totalMarks+= x1+x2+x3+x4+x5;
// average+=(x1+x2+x3+x4+x5)/2;
// percentage+=(average/500)*100;

// console.log("total marks is :"+totalMarks);
// console.log("total average is :"+average);
// console.log("total persentage is :"+percentage);

//13-------------------------------------------------------

// const month=parseInt(window.prompt("enter the month number"));

// if(month===1){
//     console.log("Days in Month:31")
// }
// else if(month===2){
//     console.log("Days in Month:28")
// }
// else if(month===3){
//     console.log("Days in Month:31")
// }
// else if(month===4){
//     console.log("Days in Month:30")
// }
// else if(month===5){
//     console.log("Days in Month:31")
// }
// else if(month===6){
//     console.log("Days in Month:30")
// }
// else if(month===7){
//     console.log("Days in Month:31")
// }
// else if(month===8){
//     console.log("Days in Month:31")
// }
// else if(month===9){
//     console.log("Days in Month:30")
// }
// else if(month===10){
//     console.log("Days in Month:31")
// }
// else if(month===11){
//     console.log("Days in Month:30")
// }
// else if(month===12){
//     console.log("Days in Month:31")
// }
// else{
//     console.log("invalid month")
// }

//14--------------------------------------------------------

// const Physics=parseInt(window.prompt("enter the number1"));
// const Chemistry=parseInt(window.prompt("enter the number2"));
// const Biology=parseInt(window.prompt("enter the number3"));
// const Mathematics=parseInt(window.prompt("enter the number4"));
// const Computer=parseInt(window.prompt("enter the number5"));

// let total="";
// let percentage="";
// let grade="";

// total=Physics+Chemistry+Biology+Mathematics+Computer;
// percentage+= (total/500)*100;

// if(percentage >= 90){
//     console.log("Grad A");
// }
// else if(percentage >= 80){
//     console.log("Grad B");
// }
// else if(percentage >= 70){
//     console.log("Grad C");
// }
// else if(percentage >= 60){
//     console.log("Grad D");
// }
// else if(percentage >= 40){
//     console.log("Grad E");
// }
// else if(percentage < 40){
//     console.log("Grad F");
// }
// else{
//     console.log("invalid Grad");
// }

//15----------------------------------------------------

// const month=parseInt(window.prompt("enter the month number"));

// switch(month){
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//         console.log("days in month:31");
//         break;
//     case 4:
//     case 6:
//     case 9:
//     case 11:
//         console.log("Days in Month: 30");
//         break;

//     case 2:
//         console.log("Days in Month: 28");
//         break;

//     default:
//         console.log("Invalid month");
// } 

//16----------------------------------------------------

// const letter=window.prompt("inter the letter");
// switch(letter){
//     case "a":
//     case "e":
//     case "i":
//     case "o":
//     case "u":
//         console.log("vowal")
//         break;
//     default:
//         console.log("consonant")
// }

//17--------------------------------------------------

// const x=parseInt(window.prompt("enter the number1"));
// const y=parseInt(window.prompt("enter the number2"));
// let result=""

// switch(true){
//     case (x>y):
//         result+= x;
//         break;
//     case(y>x):
//         result+=y;
//         break;
//     default:
//         result+="equelly"    
// }
// console.log(result)
// alert(result)

//18---------------------------------------------------------

// const x=window.prompt("enter the number");
// switch(true){
//     case(x%2==0):
//         console.log("this number is even");
//         break;
//     default:
//         console.log("this number is odd");
// }

//19------------------------------------------------------------

// const x=window.prompt("enter the number");
// switch(true){
//     case(x>0):
//         console.log("positive");
//         break;
//     case(x<0):
//         console.log("negative");
//         break;
//     default:
//         console.log("zero")

// }

//20------------------------------------------------------


// const x=+window.prompt("enter the number1");
// const operator= prompt("enter operator(+,-,*,/):");
// const y=+window.prompt("enter the number2");
// let output="";
// switch(operator){
//     case "+" :
//         output+= x+"+" +y+"="+(x+y);
//         break;
//     case "-":
//         output+= x+"-"+y+"="+(x-y); 
//         break;
//     case "*":
//         output+= x+"*"+y +"="+(x*y);
//         break;
//     case "/":
//         if(y===0){
//             output+="error";
//         }
//         else{
//             output+= x+"/"+y +"="+(x/y);
//         }
//         break;    
//     default:
//         console.log("invalid operator");
//         break;
//     }

// alert("results is =  "  + output);
// console.log("results is = " +output);











