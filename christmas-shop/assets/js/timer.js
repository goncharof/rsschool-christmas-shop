window.onload = function () {
  const timerDays = document.querySelector('.timer-item:nth-child(1) h2');
  const timerHours = document.querySelector('.timer-item:nth-child(3) h2');
  const timerMinutes = document.querySelector('.timer-item:nth-child(5) h2');
  const timerSeconds = document.querySelector('.timer-item:nth-child(7) h2');

  const now = new Date();
  const newYearDate = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);

  function updateTimer() {
    const now = new Date();
    const diff = newYearDate.getTime() - now.getTime();

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    timerDays.textContent = days.toString();
    timerHours.textContent = hours.toString();
    timerMinutes.textContent = minutes.toString();
    timerSeconds.textContent = seconds.toString();
  }

  setInterval(updateTimer, 1000);
  updateTimer();
}