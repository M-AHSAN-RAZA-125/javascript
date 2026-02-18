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
let sum = 0;// sum ka variable hm loop k andr nhi bnaynge qnk agr loop m bnaye to hr br loop chlte time iski value zero ho jaygi halanke hmn us no. ko store krne ki zroort h
for (let j = 1; j <= 100; j++) {
    sum = sum + j;
}
console.log(sum)// console loop k bahar is liye print kr rha hon qnk mughe ans 1 hi bar m chahiye for m rkhonga to reeat hoga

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
for (let j = 1 ; j <=100 ; j++){
    if (j % 2 === 1 ){
        count++;
        console.log(j);
    }
    if (count === 5) break;
}