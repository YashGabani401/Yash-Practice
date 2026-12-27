                                        // ===== daily program =====
// day 1.
console.log('day 1: 31/10/26');
console.log('1. odd or even number');
const oddEven = 1;

if (typeof oddEven === 'number') {
    if (oddEven % 2 === 0) {
        console.log(oddEven + ' is a even number');
    } else {
        console.log(oddEven + ' is a odd number')
    }
} else {
    console.log('enter a valid number');
}

console.log('\n2. multi-tier grading system');
const studentScore = 1;

if (typeof studentScore === 'number') {
    if (studentScore >= 90) {
        console.log('Grade: A');
    } else if (studentScore >= 80 && studentScore < 90) {
        console.log('Grade: B');
    } else if (studentScore >= 70 && studentScore <= 79) {
        console.log('Grade: C');
    } else if (studentScore >= 60 && studentScore <= 69) {
        console.log('Grade: D');
    } else if (studentScore < 60) {
        console.log('Grade: F (Fail)');
    } 
} else {
    console.log('enter a valid number');
}

console.log('\n3. login authentication');
const storedUsername = 'admin123';
const storedPassword = 'secretPassword';

let inputUsername = null;
let inputPassword = null;

if (inputUsername === storedUsername && inputPassword === storedPassword) {
    console.log('Access Granted');
} else {
    console.log('Access Denied');
}

console.log('\n4. age group classifier');
let age = 21;

if (typeof age === 'number') {
    if (age > 0 && age <= 12) {
        console.log('Child');
    } else if (age >= 13 && age <= 19) {
        console.log('Teenager');
    } else if (age >= 20 && age <= 64) {
        console.log('Adult');
    } else if (age >= 65) {
        console.log('Senior Citizen');
    } else {
        console.log('Invalid Age');
    }
} else {
    console.log('enter a valid number');
}

console.log('\n5. basic operation switchboard');
const num1 = 1;
const num2 = 2;

let operation = '+';

if (typeof num1 === 'number' && typeof num2 === 'number') {
    switch(operation) {
        case '+':
            console.log(num1 + num2);
            break;
        case '-':
            console.log(num1 - num2);
            break;
        case '*':
            console.log(num1 * num2);
            break;
        case '/':
            console.log(num1 / num2);
            break;
        default:
            console.log('enter a valid operator from (+, -, *, /)');
    }
} else {
    console.log('enter a valid number');
}

// day 2.
console.log('\nday 2: 01/11/26');
console.log('1. positive, negative or zero checker');
const num = 1;

if (typeof num === 'number') {
    if (num > 0) {
        console.log(num + ' is a positive number');
    } else if (num < 0) {
        console.log(num + ' is a negative number');
    } else {
        console.log(num + ' is a zero');
    }
} else {
    console.log('enter a valid number');
}

console.log('\n2. voting eligibility & registration check');
let votingAge = 21;
const isRegistered = true;

if (typeof votingAge === 'number') {
 if (typeof isRegistered === 'boolean') {
    if (votingAge >= 18 && isRegistered === true) {
        console.log('you can vote!');
    } else {
        console.log('you are not eligibile to vote.');
    }
 } else {
    console.log('enter valid value between (true/false');
 }
} else {
    console.log('enter a valid number');
}

console.log('\n3. day of the week selector');
let dayNumber = 1;

if (typeof dayNumber === 'number') {
    switch (dayNumber) {
        case 1:
            console.log('sunday');
            break;
        case 2:
            console.log('monday');
            break;
        case 3:
            console.log('tuesday');
            break;
        case 4:
            console.log('wednesday');
            break;
        case 5:
            console.log('thursday');
            break;
        case 6:
            console.log('friday');
            break;
        case 7:
            console.log('saturday');
            break;
        default:
            console.log('enter a valid number between (1-7)');
    }
} else {
    console.log('enter a valid number')
}

console.log('\n4. shopping discount tier');
const totalPurchase = 1000;

if (typeof totalPurchase === 'number') {
    if (totalPurchase >= 1000) {
        console.log('20% discount applied');
    } else if (totalPurchase >=500 && totalPurchase <= 999) {
        console.log('10% discount applied');
    } else if (totalPurchase < 500) {
        console.log('no discount available');
    }
} else {
    console.log('enter a valid number');
}

console.log('\n5. password length validator');
const password = 'admin123';

if (typeof password === 'string') {
    if (password.length >= 8) {
        console.log('password is strong enough');
    } else {
        console.log('password must be at least 8 characters long');
    }
} else {
    console.log('enter a valid string character');
}
 
// day 3.
console.log('\nday 3: 02/11/26');
console.log('1. number sequence & total sum');
console.log('failed to do');
// for (let i = 1; i <= 20; i++) {
//     console.log(i);
// }

// day 4.
console.log('\nday 4: 03/11/26');
console.log('1. forward counter (for loop)');
for (let i = 1; i <= 50; i++) {
    console.log(i);
}

// in process:

// console.log('2. backward even counter (while loop)');
// let num3 = 50;

// while (num3 <= 2) {
//     if (num3 % 2 === 0) {
//         console.log(num3);
//         num3--;
//     }
// }

// day 5.
console.log('\nday 5: 08/12/26');
// 1.
console.log('1. Clean Username & Slug Generator');
function createSlug(title) {
    const msg = title.trim().toLowerCase().replaceAll(' ', '-');
    return msg;
}

let resultCreateSlug = createSlug(' hello WORLD, this IS a CLEAN username GENERATOR');
console.log(resultCreateSlug);

// day 6.
console.log('\nday 6: 14/12/26'); 
// 1.
console.log('1. create a function to count total vowels from the string');
let vowels = 'aeiouAEIOU';
let count = 0;

function countVowels(str) {
    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

let vowelRes = countVowels('hello world');
console.log('total vowels: ' + vowelRes);

// 2.
console.log('\n1. Array Cart Manager (push, pop, unshift, shift, includes)');
const cart = ["Shoes", "Watch", "Cap"];

function updateCart(cartArr, priorityItem, regularItem) {
    cartArr.shift();
    cartArr.unshift(priorityItem);
    cartArr.pop();
    cartArr.push(regularItem);
    return console.log('Watch includes?: ' + cartArr.includes('Watch')), console.log(cartArr);
}
updateCart(cart, 'Cap', 'Shoes');

// 3.
console.log('\n2. Even Number Square Pipeline (filter, map)');
const numbers = [3, 8, 12, 5, 20, 7, 14];

function getEvenSquares(arr) {
    const even = arr.filter(i => i % 2 === 0);
    const squareRoot = even.map(i => i ** 2);
    return console.log(squareRoot);
}
getEvenSquares(numbers);

// 4.
console.log('\n3. Student Marks Analyzer (reduce, Math.max, Math.min)');
const marks = [78, 92, 85, 64, 96];

function analyzeMarks(scores) {
    let total = scores.reduce((a, b) => a + b);
    let avg = total/scores.length;
    let highest = Math.max(...scores);
    let lowest = Math.min(...scores);
    return console.log(`total: ${total}\naverage: ${avg.toFixed(2)}\nhighest: ${highest}\nlowest: ${lowest}`);
}
analyzeMarks(marks);

// 5.
console.log('\n4. Product Search & Price Sort (find, findIndex, sort)');
const product = [
    {name: 'bottle', price: 100},
    {name: 'book', price: 300},
    {name: 'printer', price: 500},
    {name: 'table', price: 700}
]

function productSort(productArr) {
    let costing = productArr.find(i => i.price > 500);
    let index = productArr.findIndex(i => i.name === 'book');
    let sort = productArr.sort((a,b) => a.price - b.price)
    return console.log('first product costing more than 500:'), console.log(costing), console.log(`\nindex of book product: ${index}`), console.log('\nsort product from lowest to highest price:'), console.log(sort);
}
productSort(product);

// day 7.
console.log('\nday 7: 16/12/26');
// 1.
console.log('\n1. student result management');
function studentResManagement(name, mark1, mark2, mark3) {
    const marks = [mark1, mark2, mark3];
    let totalMarks = mark1 + mark2 + mark3;
    let average = totalMarks/marks.length;
    let result = null;

    if (average < 35) {
        result = 'failed';
    } else {
        result = 'passed';
    }

    const msg = console.log(`Name: ${name}\nTotal: ${totalMarks}\nAverage: ${average}\nResult: ${result}`);
    return msg;
}
studentResManagement('yash', 50, 70, 90);

// 2.
console.log('\n2. Number Analyzer');
function numberAnalyzer(number) {
    let evenOddRes = null;
    let multiplicationTable = [];
    let sum = 0;
    let primeNum = 'true';

    // even or odd
    if (number % 2 === 0) {
        evenOddRes = 'even';
    } else {
        evenOddRes = 'odd';
    }

    // table
    for (let i = 1; i <= 10; i++) {
        multiplicationTable.push(`\n${number} * ${i} = ${number * i}`);
    }

    // sum
    for (let i = 1; i <= number; i++) {
        sum += i;
    }

    // prime
    if (number <= 1) {
        primeNum = 'false';
    }
    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            primeNum = 'false';
        }
    }

    const msg = console.log(`number is: ${evenOddRes}\nTable: ${multiplicationTable}\nSum: ${sum}\nPrime: ${primeNum}`);
    return msg;
}
numberAnalyzer(2);

// 3.
console.log('\n3. Employee Management System');
let employees = [
    {
        name: "Aman",
        age: 25,
        salary: 30000,
        department: "IT"
    },
    {
        name: "Priya",
        age: 28,
        salary: 45000,
        department: "HR"
    },
    {
        name: "Rahul",
        age: 23,
        salary: 25000,
        department: "IT"
    }
];

// employee details
console.log('Employee Details:');
for (let arrVal of employees) {
    if (typeof arrVal === 'object' && !Array.isArray(arrVal)) {
        for (let objVal in arrVal) {
            console.log(arrVal[objVal]);
        }
    } else {
        console.log(arrVal);
    }
}

// first employee with salary > 30000
console.log('\nFirst Employee With Salary > 30000:')
let firstEmployeeSalaryLg = employees.find(i => i.salary > 30000);
console.log(firstEmployeeSalaryLg);

// total salary
let totalSalary = employees.reduce((a, b) => a + b.salary, 0);
console.log('\ntotal salary of all employees: \n' + totalSalary);

// count employees
let totalEmployees = employees.map(i => i.name);
console.log('\ntotal employees: \n' + totalEmployees.length);

// highest salary
let highestSalaryEmp = employees.sort((a,b) => b.salary - a.salary);
console.log('\nEmployee With The Highest Salary:');
console.log(highestSalaryEmp[0]);

// 4.
console.log('\n4. Word Frequency Counter (split, toLowerCase, trim, Object keys)');
let wordCounts = {};

function countWords(sentence) {
    const finalSentence = sentence.trim().toLowerCase().split(' ');
    for (let word of finalSentence) {
        if (wordCounts[word]) {
            wordCounts[word] += 1;
        } else {
            wordCounts[word] = 1;
        }
    }
    return console.log(wordCounts);
}
countWords('this is a word counter program');

// 5.
console.log('\n5. Object Merge & Destructure (... spread, Object.seal, destructuring)');
let user = { name: "Dhruvin", city: "Surat" };
let role = { title: "Learner", level: "JS" };

const profile = Object.assign({}, user, role);
const {name, title} = profile;
Object.seal(profile);

profile.name = 'yash';
console.log(profile);

// 6.
console.log('\n6. Manual Array Reverser (for loop, length, push)');
function reverseArray(arr) {
    let reversedArr = '';
    for (let i = arr.length-1; i >= 0; i--) {
        let char = arr[i];
        reversedArr += char;
    }
    console.log(reversedArr)
}
reverseArray('bye world');

// 7.
console.log('\n4. Object Inspector & Property Check (in operator, Object.keys, Object.values, Object.entries)');
const car = { brand: "Honda", model: "City", year: 2022 };

function inspectCar(obj, prop) {
    let keys = Object.keys(obj);
    let values = Object.values(obj);
    let entries = Object.entries(obj);
    let propCheck = prop in obj;

    return console.log(`Keys: ${keys}\nValues: ${values}\nKey-Value Pair: ${entries}\nProp Exist: ${propCheck}`);
}
inspectCar(car, 'brand');

// 8.
console.log('\n8. String Analyzer');
function stringAnalyzer(str) {
    // count vowels
    let count = str.length;
    let vowels = 'aeiouAEIOU';
    let vowelsCount = 0;

    for (let char of str) {
        if (vowels.includes(char)) {
            vowelsCount++;
        }
    }

    // reverse string
    let reversedStr = '';

    for (let i = str.length-1; i >= 0; i--) {
        let char = str[i];
        reversedStr += char;
    }

    // palindrome
    let isPalindrome = 'false';

    if (str === reversedStr) {
        isPalindrome = 'true';
    }

    // count words
    let totalWordsCount = {};
    let arrayStr = str.split(' ');

    for (let word of arrayStr) {
        if (totalWordsCount[word]) {
            totalWordsCount[word] += 1;
        } else {
            totalWordsCount[word] = 1;
        }
    }
    const msg = console.log(`Total Characters: ${count}\nVowels Count: ${vowelsCount}\nReversed: ${reversedStr}\nPalindrome: ${isPalindrome}\nTotal Words Count:`);
    const msg2 = console.log(totalWordsCount);
    return msg, msg2;
}
stringAnalyzer('hello world', 'bye world');

// 9.
console.log('\n5. Formatted Date & Day Name (Date, .getDay(), .padStart(), Array)');
function formatDate(year, monthIndex, day) {
    let date = new Date();
    let currentDate = String(date.getDate()).padStart(2, '0');
    let currentMonth = String(date.getMonth() + 1).padStart(2, '0');
    let currentYear = String(date.getFullYear()).padStart(4, '0');
    
    let currentDay = date.getDay();
    let days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    let todayDayName = days[currentDay];
    return console.log(`${todayDayName} - ${currentDate}/${currentMonth}/${currentYear}`);
}
formatDate();

// 10.
console.log('\n10. Save & Load Favorite Profile (localStorage, JSON.stringify, JSON.parse, setTimeout)');
const userObj = { name: "Dhruvin", city: "Surat", topic: "Objects" };

function saveProfile(userObj) {
    let savedProfile = localStorage.setItem('_userObj', JSON.stringify(userObj));
    setTimeout(() => {
        console.log('profile saved');
    }, 1500);
}

function loadProfile() {
    let loadProfile = JSON.parse(localStorage.getItem('_userObj'));
    return loadProfile;
}
console.log('UNCOMMENT & TEST IN BROWSER CONSOLE');
// saveProfile(userObj);
// loadProfile();

// day 8.
console.log('\nday 8: 17/12/26');
// 1.
console.log('1. Grade & Pass/Fail Evaluator (if...else if...else, Comparison & Logical Operators, Function)');
function evaluateStudent(name, score) {
    let result = null;

    if (score < 0 || score > 100) {
        console.log('invalid score');
    } else if (score >= 90) {
        console.log(`name: ${name}\ngrade: a`);
    } else if (score >= 80 && score <= 89) {
        console.log(`name: ${name}\ngrade: b`)
    } else if (score >= 70 && score <= 79) {
        console.log(`name: ${name}\ngrade: c`)
    } else if (score >= 60 && score <= 69) {
        console.log(`name: ${name}\ngrade: d`)
    } else {
        console.log(`name: ${name}\ngrade: f`)
    }

    if (score >= 60) {
        result = 'passed';
    } else {
        result = 'failed';
    }
    console.log(`result: ${result}`);
}
evaluateStudent('yash', 71);

// 2.
console.log('\n2. Even Number Filter & Sum (filter, reduce, Function Expression)');
const filterNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const sumEvenNumbers = function(nums) {
    let evenNum = nums.filter(i => i % 2 === 0);
    let sum = evenNum.reduce((a,b) => a + b);

    const msg = console.log(`even numbers: ${evenNum}\nsum: ${sum}`);
    return msg;
}
sumEvenNumbers(filterNumbers);

// 3.
console.log('\n3. Nested Object & Method Helper (Objects, Nested Properties, Object Method)');
const laptop = {
    brand: 'lenovo',
    ramGB: '8 GB',
    specs: {
        processor: 'Intel Core/Core Ultra',
        storage: '256 GB'
    },
    summary: function() {
        const msg = console.log(`brand: ${this.brand}\nprocessor: ${this.specs.processor}\nstorage: ${this.specs.storage}`);
        return msg;
    }
}
laptop.summary();

// 4.
console.log('\n4. Repeating Interval Counter (setInterval, clearInterval, if condition)');
function startTickCounter(maxTicks) {
    let tick = maxTicks;
    let tickTickTimer = setInterval(() => {
        console.log(`Tick ${tick}`);
        tick--;
        if (tick <= 0) {
            clearInterval(tickTickTimer);
        }
    }, 1000);
}
console.log('UNCOMMENT');
// startTickCounter(10);

// 5.
console.log('\n5. Days Between Two Dates (Date, Subtraction in Milliseconds, Math.abs, Math.floor)');
let date = new Date();

let currentDay = String(date.getDate()).padStart(2, '0');
let currentMonth = String(date.getMonth() + 1).padStart(2, '0');
let currentYear = String(date.getFullYear()).padStart(4, '0');

let todayDate = (`${currentDay}/${currentMonth}/${currentYear}`);
let otherDate = '16/12/2026'.padStart(2, '0');

function daysBetween(d1, d2) {
    let firstDay = todayDate.slice(0 , 2);
    let firstMonth = todayDate.slice(3, 5);
    let firstYear = todayDate.slice(6 , todayDate.length);

    let lastDay = otherDate.slice(0 , 2);
    let lastMonth = otherDate.slice(3, 5);
    let lastYear = otherDate.slice(6 , otherDate.length);

    let dayDifference = firstDay - lastDay;
    let monthDifference = firstMonth - lastMonth;
    let yearDifference = firstYear - lastYear;

    const differenceMsg = console.log(`difference in:\nday: ${dayDifference}\nmonth: ${monthDifference}\nyear: ${yearDifference}`);
    return differenceMsg;
}
daysBetween(todayDate, otherDate);

// day 9.
console.log('\nday 9: 26/12/26');
// 1.
console.log('1. Stock Valuation Report (filter, reduce, typeof)');
const stock = [
    { item: "Milk", price: 60, qty: 12 },
    { item: "Curd", price: 45, qty: 0 },
    { item: "Paneer", price: 120, qty: 5 }
]

function getStockValue(list = []) {
    if (!Array.isArray(list)) return 0;

    let qty0 = list.filter(i => i.qty > 0);
    let totalQty = qty0.reduce((total, item) => total + (item.price * item.qty) ,0);
    return console.log('total inventory value: ' + totalQty);
}
getStockValue(stock);

// 2.
console.log('\n2. Config Validator & Key Audit (in, Object.keys, Object.values, for...of)');
const config = {
    host: "localhost",
    port: 3000,
    retries: 3
};

function auditConfig(cfg, requiredKey) {
    let isExist = requiredKey in cfg;
    let retrieTypeNumber = typeof cfg.retries === 'number';

    console.log('keys: ' + Object.keys(cfg));
    console.log('values: ' + Object.values(cfg));

    for (let key of Object.keys(cfg)) {
        console.log(key, cfg[key]);
    }
    
    return console.log({isExist, retrieTypeNumber});
}
auditConfig(config, 'port');

// 3.
console.log('\n3. Log Line Parser & Cleaner (trim, toLowerCase, replaceAll, includes, indexOf)');
function parseLog(rawLine) {
    let raw = rawLine.trim().toLowerCase().replaceAll('_', ' ');
    let hasError = raw.includes('error');
    let errorIndex = raw.indexOf('error');

    let clean = '';

    for (let i = 0; i < raw.length; i++) {
        let char = raw[i];
        let prevIsSpace = clean.length > 0 && clean[clean.length - 1] === ' ';
        if (!(char === ' ' && prevIsSpace)) {
            clean += char;
        }
    }

    clean = clean.trim();

    return {clean, hasError, errorIndex};
}
console.log(parseLog(' hello  world  bye__ world__  '));

// 4.
console.log('\n4. Bounded Poller with Stop Guard (setInterval, clearInterval, if/else)');
function runPoller(label, limit) {
    let attempt = 0;
    
    let loop = setInterval(() => {
        attempt++;
        console.log(label, attempt);
        if (attempt >= limit) {
            clearInterval(loop);
        }
    }, 500);

}
console.log('UNCOMMENT');
// runPoller('hello', 5);

// day 10.
console.log('\nday 10: 27/12/26');
// 1.
console.log('1. Order Discount Calculator (if/else, Logical Operators, typeof)');
function calcFinalTotal(amount, isMember) {
    if (typeof amount !== 'number' || amount < 1) return 'invalid input';

    let discount15 = 0.15 * amount;
    let discount5 = 0.5 * amount;

    if (isMember && amount >= 1000) {
        return console.log('15% discount, final amount: ' + (amount - discount15));
    } else if (isMember || amount >= 500) {
        return console.log('5% discount, final amount: ' + (amount - discount5));
    } else {
        return console.log('0% discount, final amount: ' + amount);
    }
}
calcFinalTotal(270, true);

// 2.
console.log('\n2. Word Frequency Counter (split, toLowerCase, Objects, for...of)');
function countWords(sentence) {
    if (typeof sentence !== 'string') return 'invalid sentence';

    let clear = sentence.trim().toLowerCase().split(' ');
    const count = {};

    for (let word of clear) {
        if (count[word]) {
            count[word] += 1;
        } else {
            count[word] = 1;
        }
    }

    return count;
}
console.log(countWords('hello world world hello hello world hello world world'));

// 3.
console.log('\n3. Clean Price List (filter, map, Number.isFinite)');
const rawPrices = [120, "45", -10, NaN, 300, null, 80];

function normalizePrices(list) {
    if (!Array.isArray(list)) return 'invalid array';

    let clear = list.filter(i => typeof i === 'number' && Number.isFinite && i > 0);
    let tax10 = clear.map(i => 0.10 * i - i);

    return tax10;
}
console.log(normalizePrices(rawPrices));

// 4.
console.log('\n4. One-Shot Timeout Guard (setTimeout, typeof, Math.max)');
function scheduleNotice(message, delayMs) {
    if (typeof message !== 'string' || typeof delayMs !== 'number') return 'invalid message';

    setTimeout(() => {
        console.log(message);
    }, delayMs);
}
console.log('UNCOMMENT');
// scheduleNotice('hello', 1500);

// 5.
console.log('\n5. Local Clock Stamp (Date, getHours, getMinutes, padStart)');
function formatClock(timestampMs = Date.now()) {
    if (typeof timestampMs !== 'number' || !Number.isFinite(timestampMs)) return '00:00';

    let date = new Date(timestampMs)
    if (!Number.isFinite(date.getTime())) return '00:00';

    let hours = String(date.getHours() % 12 || 12).padStart(2, '0');
    let minutes = String(date.getMinutes()).padStart(2, '0');

    return `${hours}:${minutes}`;
}
console.log(formatClock());