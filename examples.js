// Print to console
console.log("JS File Loaded!");

// Change text when button clicked
document.getElementById("btnClick").addEventListener("click", function () {
    document.getElementById("outputText").innerText = "Button Clicked!";
    document.getElementById("outputText").style.color = "green";
});

// Handle form submission
document.getElementById("btnSubmit").addEventListener("click", function () {
    let name = document.getElementById("name").value;
    if (name) {
        alert("Hello " + name + "! Form submitted successfully.");
    } else {
        alert("Please enter your name before submitting!");
    }
});
