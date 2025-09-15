// Select button and body
const colorBtn = document.getElementById('colorBtn');
const body = document.body;

// Array of colors
const colors = ['#f0f4f8', '#ffeaa7', '#dfe6e9', '#fab1a0', '#81ecec', '#55efc4'];

// Function to change background
colorBtn.addEventListener('click', () => {
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  body.style.backgroundColor = randomColor;
  alert("Background color changed! Enjoy your new vibe.");
});
