// task 1
// function sum(a,b){
//  return a+b;
// }
// var res = sum(3,2);
// alert(res);

// task 2
// function square(a){
//     return a**2
// }
// var res = square(4)
// alert(res)

// task 3
// function checker(a) {
//   if (isNaN(a) == false || a==null) {

//     if (a % 2 == 0) {
//       return `${a} is even`;
//     } 
//     else {
//       return `${a} is odd`;
//     }
//   }
//    else {
//     return "enter data in numerical format";
//   }
// }

// var res = checker(26);
// alert(res)


// task 4 
// function name(name){
//     if(name != "" && isNaN(name) && name.length>1){
//     document.writeln(`welcome ${name}<br>`)
//     }
//     else{
//         document.writeln("you entered incorrect data")
//     }
// }


// task 5 
// function max(a,b,c){
// if(a != null && isNaN(a)==false &&
//    b != null && isNaN(b)==false &&
//    c != null && isNaN(c)==false){

//     if(a>b && a>c){
//         document.writeln(`a=${a} is greater than b=${b} and c=${c} <br>`);
//         if(b>c){
//             document.writeln(` and b=${b} is greater than c=${c}`)
//         }
//         else if(c>b){
//             document.writeln(` and c=${c} is greater than b=${b}`)
//         }
//         else if(c==b){
//              document.writeln(` and c=${c} is equal to b=${b}`)
//         }
//     }
//     else if(b>a && b>c){
//         document.writeln(`b=${b} is greater than a=${a} and c=${c} <br>`);
//         if(a>c){
//             document.writeln(` and a=${a} is greater than c=${c}`)
//         }
//         else if(c>a){
//             document.writeln(` and c=${c} is greater than a=${a}`)
//         }
//         else if(c==a){
//              document.writeln(` and c=${c} is equal to a=${a}`)
//         }
//     }
//     else if(c>a && c>b){
//         document.writeln(`c=${c} is greater than a=${a} and b=${b} <br>`);
//         if(a>b){
//             document.writeln(` and a=${a} is greater than b=${b}`)
//         }
//         else if(b>a){
//             document.writeln(` and b=${b} is greater than a=${a}`)
//         }
//         else if(b==a){
//              document.writeln(` and b=${b} is equal to a=${a}`)
//         }
//     }
//     else if(a==b==c){
//         document.writeln(`a=${a} and b=${b} and c=${c} are equal`)
//     }
//    }
//    else{
//     document.writeln("you entered incorrect data!")
//    }

// }

// task 6 
// function table(a){
//     document.writeln(`Table of ${a}<br><br>`)
// for(var i=1;i<=10;i++){
//     document.writeln(`${a} x ${i} = ${a*i}<br>`)
// }
// }

// task 7 
// function result(a,b,c,d,e){
//     var marksArr = [a,b,c,d,e]
//     var total = 500;
//     var obtMarks=0;
//     for(var i=0;i<marksArr.length;i++){
//     obtMarks += marksArr[i]
//     }
//     obtMarks = parseInt(obtMarks)
//     var percentage = obtMarks/total*100;
//     if(percentage>=90){
//         var grade = "A"
//     }
//     else if(percentage>=80){
//         var grade = "B"
//     }
//     else if(percentage>=70){
//         var grade = "C"
//     }
//     else{
//         grade = "Fail"
//     }
//     document.writeln(`
//         <table class="table">
//   <thead>
//     <tr>
//       <th scope="col">Subject 1 Marks</th>
//       <th scope="col">Subject 2 Marks</th>
//       <th scope="col">Subject 3 Marks</th>
//       <th scope="col">Subject 4 Marks</th>
//       <th scope="col">Subject 5 Marks</th>
//       <th scope="col">Percentage</th>
//       <th scope="col">Obtain Marks</th>
//       <th scope="col">Total Marks</th>
//       <th scope="col">Grade</th>
//     </tr>
//   </thead>
//   <tbody>
//          <tr>
//       <td>${marksArr[0]}</td>
//       <td>${marksArr[1]}</td>
//       <td>${marksArr[2]}</td>
//       <td>${marksArr[3]}</td>
//       <td>${marksArr[4]}</td>
//       <td>${percentage}%</td>
//       <td>${obtMarks}</td>
//       <td>${total}</td>
//       <td>${grade}</td>
//     </tr>
//      </tbody>
// </table>
//         `)
        
// }
// result()

// task 8 
// function name(n1,n2,n3,n4,n5){
// if(n5 != undefined){
//     var namesArr = [n1,n2,n3,n4,n5];
// }
// else if(n4 != undefined){
//     var namesArr = [n1,n2,n3,n4];
// }
// else if(n3 != undefined){
//     var namesArr = [n1,n2,n3];
// }
// for(var i=0;i<namesArr.length;i++){
//     document.writeln(`${namesArr[i]}<br>`)
// }
// }

// task 9 
// function countVow(string){
// if(string.length>1 && isNaN(string)){
//     var count = 0;
//     for(var i=0;i<string.length;i++){
//         if(string.charAt(i)=="a"||string.charAt(i)=="e"||string.charAt(i)=="i"||string.charAt(i)=="o"||string.charAt(i)=="u"){
//             count++
//         }
//     }
//     document.writeln(count)
// }
// }

// task 10 
// function reverse(string){
// var array = Array.from(string);
// array.reverse();
// var reverseStr = array.join("")
// document.writeln(reverseStr)
// }

// task 11 
// function studentData(index){
//     var name = prompt("enter name");
//     var age = +prompt("enter age");
//     var roll = +prompt("enter roll");
//     document.writeln(`
//          <tr>
//       <th scope="col">${index}</th>
//       <th scope="col">${name}</th>
//       <th scope="col">${age}</th>
//       <th scope="col">${roll}</th>
//     </tr>
//         `)
// }
// function studentTable(rows){
// document.writeln(`
//       <table class="table">
//   <thead>
//     <tr>
//       <th scope="col">#</th>
//       <th scope="col">Name</th>
//       <th scope="col">Age</th>
//       <th scope="col">Roll</th>
//     </tr>
//   </thead>
//   <tbody>
//     `)
//     for(var i=0;i<rows;i++){
//         studentData(i+1);
//     }
//     document.writeln(`</tbody></table>`)
// }

// task 11 
// function calcPrice(price,discountPercent){
// document.writeln(price+"<br>");
// document.writeln(discountPercent+"<br>");
// var  discountedPrice = (price*discountPercent)/100;
// var newPrice = price-discountedPrice;
// document.writeln(newPrice+"<br>")
// }

// task 12 
// function temp(temp,type){
//     if(type=="F"){
//         var newTemp = (1.8*temp)+32
//         document.writeln(newTemp+"F")
//     }
//     else if(type=="C"){
//         var newTemp = (temp-32)*5/9
//         document.writeln(newTemp+"C");
//     }
    
// }
// temp(32,"F");

// task 13 
// function salaryCalc(){
//     var userDesire = +prompt("enter number of employees data you want?")
//     document.writeln(`
//       <table class="table">
//   <thead>
//     <tr>
//       <th scope="col">#</th>
//       <th scope="col">Name</th>
//       <th scope="col">Base Salary</th>
//       <th scope="col">Bonus</th>
//       <th scope="col">Tax</th>
//       <th scope="col">Net Salary</th> 
//     </tr>
//   </thead>
//   <tbody>
//     `)
//     for(var i=0;i<userDesire;i++){
//         employeeFunc(i+1);
//     }
//     document.writeln(`</tbody></table>`)
// }
// function employeeFunc(number){
//     var baseSalary = 20000;
//     var Name = prompt("enter name of employee "+number);
//     var taxPercent = +prompt("enter tax in percent on salary of employee "+number);
//     var bonusPercent = +prompt("enter bonus in percent of employee "+number);
//     var bonus = ((baseSalary*bonusPercent)/100).toFixed(0);
//     var tax = ((baseSalary*taxPercent)/100).toFixed(0);
//     var finalSalary = baseSalary+parseInt(bonus)-parseInt(tax);
//     createRow(number,Name,baseSalary,bonus,tax,finalSalary);
// }

// function createRow(number,Name,baseSalary,bonus,tax,finalSalary){
// document.writeln(`
//      <tr>
//       <th scope="col">${number}</th>
//       <th scope="col">${Name}</th>
//       <th scope="col">${baseSalary}</th>
//       <th scope="col">${bonus}</th>
//       <th scope="col">${tax}</th>
//       <th scope="col">${finalSalary}</th> 
//     </tr>
//     `)
// }
// salaryCalc();

// task 14
// function marksheet(stdName,eng,sci,comp,urdu){

//     var obtMarks = eng+sci+comp+urdu;
//     var total = 400;
//     var percentage = (obtMarks/total)*100;
//     if(percentage>=90){
//         var grade = "A";
//     }
//     else if(percentage>=80){
//         var grade = "B";
//     }
//     else if(percentage>=70){
//         var grade = "C";
//     }
//     else if(percentage>=60){
//         var grade = "D";
//     }
//     else{
//         var grade = "Fail"
//     }
//     createNewRow(stdName,obtMarks,total,percentage,grade);

// }
// function createNewRow(Name,obtMarks,total,percentage,grade){
// document.writeln(`
//       <table class="table">
//   <thead>
//     <tr>
//       <th scope="col">Name</th>
//       <th scope="col">obt Marks</th>
//       <th scope="col">total Marks</th>
//       <th scope="col">Percentage</th>
//       <th scope="col">Grade</th> 
//     </tr>
//   </thead>
//   <tbody>
//      <tr>
//       <th scope="col">${Name}</th>
//       <th scope="col">${obtMarks}</th>
//       <th scope="col">${total}</th>
//       <th scope="col">${percentage}%</th>
//       <th scope="col">${grade}</th> 
//     </tr>
//     </tbody>
//     </table>
//     `)
// }
// marksheet("sami",90,80,70,60);
// function doom(a,l){
// for(var i=0;i<l;i++){
//     for(var j=0;j<=i;j++){
//         document.writeln(a)
//     }
//     document.writeln("<br>")
// }
// }

// doom("*",5)