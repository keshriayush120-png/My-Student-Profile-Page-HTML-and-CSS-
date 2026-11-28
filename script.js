// (a) Variables: student name and marks in three subjects (out of 100)
var studentName = "Ayush";
var subject1 = 85;
var subject2 = 78;
var subject3 = 92;

// (b) Total marks and percentage
var total = subject1 + subject2 + subject3;
var percentage = (total / 300) * 100;

console.log("Student Name: " + studentName);
console.log("Marks: " + subject1 + ", " + subject2 + ", " + subject3);
console.log("Total Marks: " + total + " / 300");
console.log("Percentage: " + percentage.toFixed(2) + "%");

// (c) Grade using if / else if / else
var grade;
if (percentage >= 75) {
  grade = "A";
} else if (percentage >= 60) {
  grade = "B";
} else if (percentage >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}
console.log("Grade: " + grade);

// (d) Scholarship: percentage > 80 AND every subject > 60
if (percentage > 80 && subject1 > 60 && subject2 > 60 && subject3 > 60) {
  console.log("Eligible for scholarship");
} else {
  console.log("Not eligible for scholarship");
}

// Even numbers from 1 to 20 and their sum (using % operator)
var evenSum = 0;
var evenNumbers = [];
for (var i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    evenNumbers.push(i);
    evenSum += i;
  }
}
console.log("Even numbers from 1 to 20: " + evenNumbers.join(", "));
console.log("Sum of even numbers: " + evenSum);