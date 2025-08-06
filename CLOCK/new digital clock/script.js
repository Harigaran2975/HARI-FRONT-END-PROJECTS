let userSetTime = null;

function updateClock() {
  const now = userSetTime ? new Date(userSetTime.getTime() + (Date.now() - userSetTime.realTime)) : new Date();
  const hr = now.getHours();
  const min = now.getMinutes();
  const sec = now.getSeconds();

  // Rotate analog hands
  document.getElementById("hour").style.transform = `rotate(${(hr % 12) * 30 + min / 2}deg)`;
  document.getElementById("minute").style.transform = `rotate(${min * 6}deg)`;
  document.getElementById("second").style.transform = `rotate(${sec * 6}deg)`;

  // Digital time
  const formattedTime = `${String(hr).padStart(2, '0')}:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  document.getElementById("digital-time").textContent = formattedTime;

  // Date and Day
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dateStr = `${days[now.getDay()]}, ${now.toLocaleDateString()}`;
  document.getElementById("date").textContent = dateStr;
}

setInterval(updateClock, 1000);
updateClock();

// Handle editable time
document.getElementById("edit-time").addEventListener("change", function () {
  const timeValue = this.value;
  if (timeValue) {
    const [h, m] = timeValue.split(":");
    const now = new Date();
    now.setHours(h, m, 0);
    userSetTime = {
      realTime: Date.now(),
      getTime: () => new Date(now),
    };
    userSetTime = {
      getTime: () => new Date(now),
      realTime: Date.now()
    };
  }
});
