const noBtn = document.getElementById('noBtn');

noBtn.addEventListener('mouseover', () => {
    // Generate random coordinates within the screen
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    
    // Optional: Change the text like in the video
    const phrases = ["No seems a bit shy", "Haha, nice try!", "You can't escape love!"];
    document.getElementById('message').innerText = phrases[Math.floor(Math.random() * phrases.length)];
});
const yesBtn = document.getElementById('yesBtn');

yesBtn.addEventListener('click', () => {
    document.querySelector('.card').innerHTML = `
        <h1>It's a date then!</h1>
        <p>Knew you'd say yes</p>
        <img src="celebration-gif.gif" style="width:100%">
    `;
});