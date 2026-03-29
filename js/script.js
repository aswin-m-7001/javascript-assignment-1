function calculateGrade() {

    // Input using prompt()
    let m1 = parseFloat(prompt("Enter marks for Subject 1:"));
    let m2 = parseFloat(prompt("Enter marks for Subject 2:"));
    let m3 = parseFloat(prompt("Enter marks for Subject 3:"));
    let m4 = parseFloat(prompt("Enter marks for Subject 4:"));
    let m5 = parseFloat(prompt("Enter marks for Subject 5:"));

    // Total
    let total = m1 + m2 + m3 + m4 + m5;

    // Average
    let average = total / 5;

    let grade;

    // Grade calculation (as per assignment)
    if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else if (average >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    // Display using alert()
    alert(
        "Total Marks: " + total +
        "\nAverage: " + average +
        "\nGrade: " + grade
    );

    // Also display on page (extra improvement)
    document.getElementById("result").innerHTML =
        `<p>Total: ${total}</p>
         <p>Average: ${average}</p>
         <p>Grade: ${grade}</p>`;
}