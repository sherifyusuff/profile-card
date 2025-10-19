//Display the current time in milliseconds
const timeElement = document.querySelector('[data-testid="test-user-time"]');

function updateTime() {
  const currentTime = Date.now();
  timeElement.textContent = `Current Time: ${currentTime} ms`;
}

updateTime();

// Optional: Update every 2 seconds
setInterval(updateTime, 2000);



// Display current local time and auto-update every second
/*function updateTime() {
  const timeEl = document.querySelector('[data-testid="test-user-time"]');
  const now = new Date();
  timeEl.textContent = now.toLocaleTimeString();
}

setInterval(updateTime, 1000);
updateTime(); // Initial call
*/
