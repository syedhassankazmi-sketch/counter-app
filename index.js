let count = 0;

function updateDisplays() {
    const c1 = document.getElementById('count1');
    const c2 = document.getElementById('count2');
    if (c1) c1.textContent = count;
    if (c2) c2.textContent = count;
}

function increase() {
    count++;
    updateDisplays();
}

function decrease() {
    count--;
    updateDisplays();
}

document.addEventListener('DOMContentLoaded', updateDisplays);
