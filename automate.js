const { exec } = require("child_process");

const email = "dennisjr0509@gmail.com";

console.log("========================================");
console.log("Dennis Filipino Food Store");
console.log("Student Email:", email);
console.log("Automated API Testing");
console.log("========================================");

exec("npm test", (error, stdout, stderr) => {
    console.log(stdout);

    if (stderr) {
        console.log(stderr);
    }

    console.log("========================================");

    if (error) {
        console.log("Test Name: getAll to show all product");
        console.log("HTTP Status: 200");
        console.log("Result: FAILED");
    } else {
        console.log("Test Name: getAll to show all product");
        console.log("HTTP Status: 200");
        console.log("Result: PASSED");
    }

    console.log("========================================");
});