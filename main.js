function CountdownTimer({ selector, targetDate }) {
  const timer = document.querySelector(selector);

  function updateTimer() {
    const currentTime = Date.now();
    const time = targetDate - currentTime;

    const days = Math.floor(time / (1000 * 60 * 60 * 24));
    const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((time % (1000 * 60)) / 1000);

    timer.querySelector('[data-value="days"]').textContent = days;
    timer.querySelector('[data-value="hours"]').textContent = hours;
    timer.querySelector('[data-value="mins"]').textContent = mins;
    timer.querySelector('[data-value="secs"]').textContent = secs;
  }

  updateTimer();

  setInterval(updateTimer, 1000);
}

CountdownTimer({
  selector: "#timer-1",
  targetDate: new Date("Aug 17, 2026"),
});
