const states = ['WITNESS', 'AGREE', 'DECIDE', 'RESET', 'REPEAT'];
let idx = 0;
const line = document.getElementById('stateLine');
setInterval(() => {
  idx = (idx + 1) % states.length;
  line.textContent = states[idx];
}, 1200);
