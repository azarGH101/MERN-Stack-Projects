// Display the current local time and date.
const days = ['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];

function myDigitalClock() {
    const now = new Date();
    const hour24 = now.getHours();
    const hour12 = hour24 % 12 || 12;
    const period = hour24 >= 12 ? 'PM' : 'AM';

    document.getElementById('hour').textContent = String(hour12).padStart(2, '0');
    document.getElementById('min').textContent = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('sec').textContent = String(now.getSeconds()).padStart(2, '0');

    const periodElement = document.getElementById('period');
    const pheadElement = document.getElementById('phead');
    pheadElement.textContent = period;
    periodElement.style.backgroundColor = period === 'PM' ? 'red' : 'green';
    pheadElement.style.color = 'whitesmoke';

    document.getElementById('dated').textContent = String(now.getDate()).padStart(2, '0');
    document.getElementById('month').textContent = String(now.getMonth() + 1).padStart(2, '0');
    document.getElementById('year').textContent = now.getFullYear();
    document.getElementById('day').textContent = days[now.getDay()];
}

// Render immediately, then update once per second.
myDigitalClock();
setInterval(myDigitalClock, 1000);