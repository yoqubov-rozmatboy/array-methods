//array methods
const arr = [1, 2, 3, 4,];

//push-arrayga yangi element qo'shadi (oxiriga)
arr.push(5);
console.log(arr); //[1, 2, 3, 4, 5]

//pop-arrayning oxirgi elementini o'chiradi 
arr.pop();
console.log(arr, 'pop');

//unshift-arrayga yangi element qo'shadi (boshiga)
arr.unshift(0);
console.log(arr, 'unshift'); 

//shift-arrayning birinchi elementini o'chiradi
arr.shift();
console.log(arr, 'shift');

// //delete-arrayning istalgan elementini o'chiradi
// delete arr[0];
// console.log(arr, 'delete'); 

// //slice-array elementlarini index boyicha nusxalaydi
// const newArr = arr.slice(0,2);
// console.log(newArr, 'slice'); //[2, 3]

// //splice-array elementlarini index boyicha ozgartiradi
// arr.splice(1, 2, 'a',  true);
// console.log(arr,); 

//join-arrayning barcha elementlarini birlashtirib, string hosil qiladi
const str = arr.join('=');
console.log(str, 'join'); 

//concat-arraylarni birlashtiradi