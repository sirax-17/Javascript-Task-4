// Task 1 : Student Registration Form

let studentName = "Luffy";
let age = 20;
let department = "Information Technology";
let cgpa = 8.5;
console.log("----- Student Details -----");
console.log("Student Name :", studentName);
console.log("Age :", age);
console.log("Department :", department);
console.log("CGPA :", cgpa);

// Task 2 : Employee Details

let employee = {
    employeeId: "EMP101",
    employeeName: "Sanji",
    department: "Frontend",
    salary: 35000
};
console.log("----- Employee Details -----");
console.log("Employee Name :", employee.employeeName);
console.log("Salary :", employee.salary);

// Task 3 : Shopping Cart

let products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headset"];
console.log("----- Shopping Cart -----");
console.log("First Product :", products[0]);
console.log("Last Product :", products[products.length - 1]);
console.log("Total Products :", products.length);

// Task 4 : Student Marks

let tamil = 80;
let english = 85;
let maths = 90;
let science = 88;
let social = 82;
let total = tamil + english + maths + science + social;
let average = total / 5;
console.log("----- Student Marks -----");
console.log("Total Marks :", total);
console.log("Average :", average);

// Task 5 : Age Checker

let voterAge = 21;
if (voterAge >= 18) {
    console.log("Eligible to Vote");
} else {
    console.log("Not Eligible");
}

// Task 6 : Login System

let username = "admin";
let password = "12345";
if (username === "admin" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}

// Task 7 : Calculator

let number1 = 20;
let number2 = 5;
console.log("Addition :", number1 + number2);
console.log("Subtraction :", number1 - number2);
console.log("Multiplication :", number1 * number2);
console.log("Division :", number1 / number2);
console.log("Modulus :", number1 % number2);

// Task 8 : Electricity Bill

let customerName = "Zoro";
let units = 180;
let billAmount;
if (units <= 100) {
    billAmount = units * 2;
}
else if (units <= 200) {
    billAmount = units * 4;
}
else {
    billAmount = units * 6;
}
console.log("----- Electricity Bill -----");
console.log("Customer Name :", customerName);
console.log("Units :", units);
console.log("Bill Amount : ₹" + billAmount);

// Task 9 : Employee Salary

let basicSalary = 30000;
let bonus = 5000;
let grossSalary = basicSalary + bonus;
console.log("----- Employee Salary -----");
console.log("Gross Salary : ₹" + grossSalary);

// Task 10 : Movie Ticket Price

let ticketPrice = 180;
let numberOfTickets = 4;
let totalAmount = ticketPrice * numberOfTickets;
console.log("----- Movie Ticket -----");
console.log("Ticket Price : ₹" + ticketPrice);
console.log("Tickets :", numberOfTickets);
console.log("Total Amount : ₹" + totalAmount);

// Task 11 : Product Discount

let productName = "Laptop";
let price = 60000;
let discount;
let finalPrice;
if (price > 5000) {
    discount = price * 20 / 100;
}
else {
    discount = price * 10 / 100;
}
finalPrice = price - discount;
console.log("----- Product Bill -----");
console.log("Product :", productName);
console.log("Original Price : ₹" + price);
console.log("Discount : ₹" + discount);
console.log("Final Price : ₹" + finalPrice);

// Task 12 : Function Practice

function studentDetails(name, dept, cgpa) {
    console.log("----- Student Information -----");
    console.log("Name :", name);
    console.log("Department :", dept);
    console.log("CGPA :", cgpa);
}
studentDetails("Luffy", "CSE", 8.9);

// Task 13 : Bank Balance

let accountHolder = "Sirax";
let currentBalance = 50000;
let withdrawAmount = 12000;
let remainingBalance = currentBalance - withdrawAmount;
console.log("----- Bank Details -----");
console.log("Account Holder :", accountHolder);
console.log("Remaining Balance : ₹" + remainingBalance);

// Task 14 : Mobile Recharge

let mobileNumber = "9876543210";
let rechargeAmount = 299;
console.log("Recharge Successful");
console.log("Mobile Number :", mobileNumber);
console.log("Recharge Amount : ₹" + rechargeAmount);

// Task 15 : Restaurant Bill

let foodName = "Chicken Biryani";
let quantity = 2;
let foodPrice = 250;
let totalBill = quantity * foodPrice;
console.log("----- Restaurant Bill -----");
console.log("Food Name :", foodName);
console.log("Quantity :", quantity);
console.log("Price : ₹" + foodPrice);
console.log("Total Bill : ₹" + totalBill);