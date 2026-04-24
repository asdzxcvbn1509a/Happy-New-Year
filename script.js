const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const countDown = document.getElementById("countDown");
const newYear = document.getElementById("newYear");

const currentYear = new Date().getFullYear();
const newYearTime = new Date(`january 01 ${currentYear + 1} 00:00:00`);

const second = 1000;
const minute = second * 60;
const hour = minute * 60;
const day = hour * 24;

function updateCountDown() {
  const currentTime = new Date();
  const diff = newYearTime - currentTime;
  const d = Math.floor(diff / day);
  const h = Math.floor((diff % day) / hour);
  const m = Math.floor((diff % hour) / minute);
  const s = Math.floor((diff % minute) / second);

  days.innerHTML = d < 10 ? `0${d}` : d;
  hours.innerHTML = h < 10 ? `0${h}` : h;
  minutes.innerHTML = m < 10 ? `0${m}` : m;
  seconds.innerHTML = s < 10 ? `0${s}` : s;
  newYear.innerHTML = `Happy New Year | ${currentYear + 1}`;
}

setInterval(updateCountDown, 1000);
