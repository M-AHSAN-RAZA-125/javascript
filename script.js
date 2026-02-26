// /control flow
let score = 5;
let grade = score >= 90 ? "A1" : score >= 80 ? "A" : score >= 70 ? "B" : score >= 60 ? "C" : "fail";
console.log(grade)

switch (3) {
    case 1:
        console.log("hmmhmmmhmm")
        break
    case 2:
        console.log("hahahahha")
        break;
    case 3:
        console.log("hihhihihhih")
        break
}

function getgrade(numbers) {
    if (numbers >= 90 && numbers <= 100) {
        return "A1";
    } else if (numbers >= 80 && numbers <= 89) {
        return "A";
    } else if (numbers >= 70 && numbers <= 79) {
        return "B";;
    } else if (numbers >= 60 && numbers <= 69) {
        return "C"
    } else if (numbers >= 33 && numbers <= 59) {
        return "D";
    } else if (numbers >= 0 && numbers <= 32) {
        return "fail";
    } else {
        return "invalid marks"
    }

}
console.log(getgrade(42))


// erly return pattern
function getgrade(numbers) {
    if (numbers >= 90 && numbers <= 100) return "A1"
    if (numbers >= 80 && numbers <= 89) return "A"
    if (numbers >= 70 && numbers <= 79) return "B"
    if (numbers >= 60 && numbers <= 69) return "C"
    if (numbers >= 33 && numbers <= 59) return "D"
    if (numbers >= 0 && numbers <= 32) return "fail"
    return "invalid marks"


}
console.log(getgrade(42))



// rock paper scissor
function rps(user, computer) {
    if (user === computer) return "draw";

    if (user === "rock" && computer === "scissor") return "user";
    if (user === "scissor" && computer === "paper") return "user";
    if (user === "paper" && computer === "rock") return "user";
    return "computer";

}
console.log(rps("scissor", "paper"))


// loops
// for loops
// for (let i = 1; i <= 100; i++) {
//     console.log(i)
// }
// while loop
// start
// while(end){
//     console.log()
//     change
// }
// let i = 1;
// while (i <= 1300000) {
//     console.log(i, "akonamatata");
//     i++;
// }
// do while loop
// let j = 1;
// do {
//     console.log(j);
//     j++;
// }
// while (j<=100);
// 


// break and countinue concepts
for (let k = 1; k <= 201; k++) {
    if (k === 23) {
        break;
    }
    console.log(k);
}
for (let k = 1; k <= 201; k++) {
    if (k === 23) {
        continue;
    }
    console.log(k);
}
// print 1 to 40 only even numbers
for (let i = 1; i <= 40; i++) {

    if (i % 2 === 0) {

        console.log(i)
    }
}
// print 1 to 40 only odd numbers by for looops
for (let i = 1; i <= 40; i++) {

    if (i % 2 === 1) {

        console.log(i)
    }
}
// print 1 to 40 only odd numbers by while looops
// let i = 1;
// while (i <= 40) {
//     if (i % 2 === 1) {
//         console.log(i)
//         i++;
//     }
// }
// print tha table of 5
for (let j = 1; j <= 10; j++) {
    // console.log(j*5);
    console.log(`5 * ${j} = ${5 * j}`)
}
// sum of numbers from 1 to 
// let sum = 0;// sum ka variable hm loop k andr nhi bnaynge qnk agr loop m bnaye to hr br loop chlte time iski value zero ho jaygi halanke hmn us no. ko store krne ki zroort h
// for (let j = 1; j <= 100; j++) {
//     sum = sum + j;
// }
// console.log(sum)// console loop k bahar is liye print kr rha hon qnk mughe ans 1 hi bar m chahiye for m rkhonga to reeat hoga

// print aal numbers betweeen 1 to 50 that divisble by 3
for (let j = 1; j <= 50; j++) {
    if (j % 3 === 0)
        console.log(j)
}
// ask from a user numbers and print into even or odd
// let val = prompt("give me a number");
// for (let j = 1; j <= val; j++) {
//     if (j % 2 === 0) {
//         console.log(`${j} is even`)
//     }
//     else {
//         console.log(`${j} is odd`)
//     }
// }
// print all the numbers from 1 to 100 which are divisle by 3 and 5
for (let j = 1; j <= 100; j++) {
    if (j % 3 === 0 && j % 5 === 0) {
        console.log(j);
    }
}
// print first 5 odd numbers only
let count = 0;
for (let j = 1; j <= 100; j++) {
    if (j % 2 === 1) {
        count++;
        console.log(j);
    }
    if (count === 5) break;
}


// functons


function print() {
    console.log("hahahahha")
}
print();


// function with parameter and arguments
function print(v1) {
    console.log(`${v1} prh rha h`)
}
print("Zain");
print("Mohsin");
print("Ahsan");
print("Salman");
print("Sami");

// arguments hn ye sare"Sami","Salman","Ahsan","Mohsin","Zain".

// function num(no1, no2) {// no1 and no 2 is parameter
//     console.log(no1 + no2)

// }
// num(989, "233");// argument hn 989,"233"




// default parameters
function abc(v1 = 0, v2 = 0) {// =0 by default de rhe hn mtlb agr user input m kuch na likhe to by default value 0 hogi or agr value de de to jo value dega wo hojaygi
    console.log(v1, v2)
}
abc();



// rest operator
// 1st tarika
function abcd(...val) {// (...)ye rest operator h ise is loye use krte hn take agr arguments zyada hon to parameter zyada na likhna pre
    console.log(val);
}
abcd(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);





// rest operator
// 2nd tarika
function abcd(a, b, c, ...val) {// (...)ye rest operator h ise is loye use krte hn take agr arguments zyada hon to parameter zyada na likhna pre
    console.log(a, b, c, val);
}
abcd(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);


// return
function ahsan(a) {
    return 11 + a;
}



let val = ahsan(23);
console.log(val)


//  Print numbers from 1 to 10 using a for loop
for (let i = 1; i <= 10; i++) {
    console.log(i);
}
//  Print numbers from 10 to 1 (reverse order).
for (let i = 10; i >= 1; i--) {
    console.log(i);
}
//  Print all even numbers from 1 to 20.
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
//  Print the table of 5 (5 x 1 = 5 … 5 x 10 = 50).
let times = 0;
while (times <= 9) {
    times++;
    console.log(`5 x ${times} = ${times * 5}`);
}
// Print all odd numbers from 1 to 15.
for (let i = 1; i <= 15; i++) {
    if (i % 2 === 1) {
        console.log(i);
    }
}
// Print numbers from 50 to 40 (reverse).
for (let i = 50; i >= 40; i--) {
    console.log(i);
}
// Print the table of 7.
let i = 0;
while (i <= 9) {
    i++;
    console.log(`7 x ${i} = ${i * 7}`)
}
//  Find the sum of even numbers from 1 to 50.
let j = 1;
while (j <= 50) {
    j++;
}
// 1 se 100 tak ke numbers me se sirf unka sum nikaalo jo 3 aur 5 dono se divisible ho.
let total = i;
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        total += i;
    }
}
console.log(total);


// let num = 12345;Is number ke digits ka sum nikaalo.
// let num = 12345;
// let som = 0;
// while (num > 0) {
//     som += num % 10;
//     num = Math.floor(num / 10)
// }
// console.log(som);


// let num = 908;
// let som = 0;
// while (num > 0) {
//     som += num % 10;
//     num=Math.floor(num/10)
// }

// console.log(som);
// let num = 4567;Is number ko reverse karo.
// let num = 4567;
// let reverse = 0;
// while (reverse <= 4) {
//     reverse = num % 10;
//     num= Math.floor(num /10);
//     reverse=num
// }
// console.log(reverse);



// let num = 987654;Is number me kitne digits hain count karo.
// let num = 987654;
// let counter = 0;
// while (num > 0) {
//     num = Math.floor(num / 10);
//     counter++;
// }
// console.log(counter);

// let num = 302;To reverse kya hoga? 💪
// let num = 302;
// let reverse = 0;
// while (num > 0) {
//     digit = num % 10;
//     reverse = num * 10 + digit;
//     num = Math.floor(num / 10);
// }
// console.log(reverse)
// Find the sum of numbers from 1 to 20.
let num = 1;
let sum = 0;
while (num < 21) {
    num++;
    sum = sum + num;

}
console.log(num);