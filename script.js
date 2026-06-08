

function convertTemp(){
    let celsius=
    document.getElementById("celsius").value;
    if(celsius=== ""){
        document.getElementById("result").innerText=
        "Please enter a value";
        return;
    }
    let fahrenheit = (celsius*9/5)+32;
     document.getElementById("result").textContent=
     celsius+"C="+ fahrenheit+"F";
}

function convertDis(){
    let kilometer=
    document.getElementById("Kilometers").value;
    if(kilometer=== ""){
        document.getElementById("result2").innerText=
        "Please enter a value";
        return;
    }
    let miles=kilometer*0.6214;
    document.getElementById("result2").innerText=
    kilometer+" km= "+miles.toFixed(2)+" miles";
}


function calculateSI(){
    let p=
    document.getElementById("principal").value;
    let r=
    document.getElementById("rate").value;
    let t=
    document.getElementById("time").value;

    if(p==="" || r==="" || t===""){
        document.getElementById("result3").innerText=
        "Please fill all fields";
        return;
    }
    let si=(p*r*t)/100;
    document.getElementById("result3").innerText=
    "simple Interest= "+si.toFixed(2);
}

function calculateCI(){
    let p=
    document.getElementById("principal2").value;
    let r=
    document.getElementById("rate2").value;
    let t=
    document.getElementById("time2").value;
    let n=
    document.getElementById("n").value;

    if(p==="" || r==="" || t==="" || n===""){
        document.getElementById("result4").innerText=
        "Please fill all fields";
        return;
    }
    let amount=p*Math.pow((1+(r/100)/n),n*t);
    let ci=amount-p;
    document.getElementById("result4").innerText=
    "compound interest= "+ci.toFixed(2) +", Total amount= "+amount.toFixed(2);
}


function calculateAge(){
    let dob=
    document.getElementById("dob").value;

    if(dob ===""){
        document.getElementById("result5").innerText=
        `Please enter date of birth`;
        return;
    }
    let birthdate =new Date(dob);
    let todaydate = new Date();

    let years = todaydate.getFullYear()-birthdate.getFullYear();
    let months = todaydate.getMonth()-birthdate.getMonth();
    let days = todaydate.getDate()-birthdate.getDate();

    if(days<0){
        months--;
        let lastmonth = 
        new Date(todaydate.getFullYear(),todaydate.getMonth(),0);
        days  += lastmonth.getDate();
    }
    if(months<0){
        years--;
        months += 12;
    }


    document.getElementById("result5").innerText=
    `Age:  ${years} years, ${months} Months, ${days} days`
}

function calculateBMI(){
    let weight=
    document.getElementById("weight").value;
    let height=
    document.getElementById("height").value;

    if(weight ==="" || height===""){
        document.getElementById("result6").innerText=
        `Please fill all fields`;
        return;
    }
    height=height/100;

    let bmi= weight/(weight*height);
    let status="";

    if(bmi<18.5){
        status="Underweight";
    }else if(bmi >=18.5 && bmi <25){
        status="Normal";
    }else if(bmi>=25 && bmi<30){
        status="overweight";
    }else{
        status="Obese";
    }

    document.getElementById("result6").innerText=
    `BMI=  ${bmi.toFixed(2)} ( ${status} )`;

}

function CalculateAC(){
    let radius=
    document.getElementById("circle").value;
    if(radius=== ""){
        document.getElementById("result7").innerText=
        "Please enter a value";
        return;
    }
    let area=(22/7)*radius*radius;
    document.getElementById("result7").innerText=
    `area of circle = ${area.toFixed(2)}`;
}

function CalculateAR(){
    let l=
    document.getElementById("length").value;
    let w=
    document.getElementById("width").value;
    if(l=== "" || w===""){
        document.getElementById("result8").innerText=
        "Please fill all fields";
        return;
    }
    let area=l*w;
    document.getElementById("result8").innerText=
    `area of rectangle = ${area.toFixed(2)}`;
}

function CalculatePer(){
    let om=
    document.getElementById("obtainedm").value;
    let tm=
    document.getElementById("totalm").value;
    if(om=== "" || tm===""){
        document.getElementById("result9").innerText=
        "Please enter all values";
        return;
    }
    let percen=(om/tm)*100;
    document.getElementById("result9").innerText=
    `Marks = ${percen.toFixed(2)} %`;
}

function calculategrade(){
let obm=
    document.getElementById("obtainedmarks").value;
    let tom=
    document.getElementById("totalmarks").value;
    if(obm=== "" || tom===""){
        document.getElementById("result10").innerText=
        "Please enter all values";
        return;
    }
    let per=(obm/tom)*100;
    let grade="";
    if(per>=90){
        grade="+A";
    }else if(per>=80 && per<90){
        grade="A";
    }else if(per>=60 && per<80){
        grade="B";
    }else if(per<=50 && per>=40){
        grade="c";
    }else{
        grade="F = fail";
    }
    document.getElementById("result10").innerText=
    `Grade = ${grade} `;
}

function calcuTime(){
    let sec=
    document.getElementById("TiS").value;
    if(sec==="" || sec<0){
       document.getElementById("result11").innerText=
       "Enter valid seconds";
       return;
    }
    sec =parseInt(sec);
    let hours=Math.floor(sec/3600);
    let minutes=Math.floor((sec % 3600)/60);
    let seconds=sec % 60;

    hours=hours.toString().padStart(2,"0");
    minutes=minutes.toString().padStart(2,"0");
    seconds=seconds.toString().padStart(2,"0");

    document.getElementById("result11").innerText=
    `Time : ${hours} : ${minutes} : ${seconds}`;
}

function checkLeap(){
    let year=
    document.getElementById("year").value;
    if(year==="" || year<0){
        document.getElementById("result12").innerText=
        `Enter valid year`;
        return;
    }
     year=parseInt(year);
    if((year % 4 ===0 && year % 100 !==0) || year % 400 ===0){
        document.getElementById("result12").innerText=
        `${year} is a leap year`;
    }else{
        document.getElementById("result12").innerText=
        `${year} is not a leap year`;
    }
}

function ckeckEO(){
    let num13 =
    document.getElementById("EOCH").value;
    if(num13===""){
        document.getElementById("result13").innerText=
        `Please Enter a number`;
        return;
    }
    num13 =parseInt(num13);
    if(num13 % 2===0 ){
        document.getElementById("result13").innerText=
        `${num13} is even`;
    }else{
        document.getElementById("result13").innerText=
        `${num13} is odd`;
    }
}



function CheckPrime(){
    let num =
    document.getElementById("num14").value;
    if(num==="" || num <1){
        document.getElementById("result14").innerText=
        `Enter valid number`;
    }
    num =parseInt(num);
    let isPrime = true;

    if(num===1){
        isPrime=false;

    }else{
        for(i=2;i<=Math.sqrt(num);i++){
            if(num % i === 0){
                isPrime=false;
                break;
            }
        }
    }
    if(isPrime){
        document.getElementById("result14").innerText=
        `${num} is prime`;
    }else{
        document.getElementById("result14").innerText=
        `${num} is not prime`;
    }
    
}

function findFact(){
    let num = 
    parseInt(document.getElementById("num15").value);
    let result = document.getElementById("result15");

    if(isNaN(num) || num<0){
        result.innerHTML=`Enter a positive number`;
        return;
    }
    let fact=1;
    for(let i=1;i<=num;i++){
        fact *= i; 
    }
    result.innerHTML=`Factorial of ${num} = ${fact}`;

}

function generateT(){
    let num = parseInt(document.getElementById("num16").value);
    let result=document.getElementById("result16");

    if(isNaN(num)){
        result.innerText=`Enter a valid number`;
        return;
    }
    let table="";
    for(let i=1;i<=10;i++){
        table += `${num*i}<br>`;
    }
    result.innerHTML= table;
}

function findsqrt(){
    let num = 
    parseInt(document.getElementById("num17").value);
    let result = document.getElementById("result17");

    if(isNaN(num) || num<0){
        result.innerHTML=`Enter a positive number`;
        return;
    }
    let sqrt=Math.sqrt(num);
    result.innerHTML=`square root of ${num} = ${sqrt}`;
}

function convertUnit(){
    let value = parseFloat(document.getElementById("value").value);
    let type=document.getElementById("type").value;
    let result=document.getElementById("result18");

    if(isNaN(value)){
        result.innerText=`Enter a valid number`;
        return;
    }
    let answer;
    if(type==="inToCm"){
        answer=value*2.54;
        result.innerHTML=`${value} Inch = ${answer.toFixed(2)} CM`;
    }else{
        answer=value/2.54;
        result.innerHTML=`${value} CM = ${answer.toFixed(2)} Inch`;
    }

}


function ConvertCurr(){
    let value = parseFloat(document.getElementById("INR").value);
    let type=document.getElementById("type2").value;
    let result=document.getElementById("result19");

    if(isNaN(value)){
        result.innerText=`Enter a valid number`;
        return;
    }
     let ans;
    if(type==="INRToUSD"){
     ans=value*88;
     result.innerText=`${value} INR = ${ans} USD`;

    }else{
         ans=value*93.5;
     result.innerText=`${value} INR = ${ans} USD`;
    }

}



function swapN(){
    let a = 
    parseFloat(document.getElementById("num1").value);
    let b = 
    parseFloat(document.getElementById("num2").value);
    let result = document.getElementById("result20");

    if(isNaN(a) || isNaN(b)){
        result.innerHTML=`Enter both numbers`;
        return;
    }
    let temp =a;
    a=b;
    b=temp;

    result.innerHTML=
    `after swaping:<br>
    First Number = ${a}<br>
    second Number = ${b}`;

}