const button = document.getElementById("colorBtn");
const colors = [
    '#3498db', // blue
    'green',
    'tomato',
    'purple',
    '#f1c40f', // yellow
    '#2ecc71'  // light green
];

button.addEventListener('click', () => {
    const next = colors[Math.floor(Math.random() * colors.length)];
    button.style.backgroundColor = next;
});