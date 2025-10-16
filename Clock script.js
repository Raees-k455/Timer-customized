 function updateTime() {
        const now = new Date();
        const hour = now.getHours();
        const minute = now.getMinutes();
        const second = now.getSeconds();

        document.getElementById('hour').innerHTML = hour.toString().padStart(2, '0');
        document.getElementById('minute').innerHTML = minute.toString().padStart(2, '0');
        document.getElementById('second').innerHTML = second.toString().padStart(2, '0');

        // Calculate progress of loading bar
        const startHour = 8;
        const endHour = 17;
        const currentHour = now.getHours();
        var percentComplete =
          currentHour >= endHour
            ? 100
            : currentHour <= startHour
            ? 0
            : ((currentHour - startHour) / (endHour - startHour)) * 100;

        document.getElementById('loading-bar').style.width = percentComplete + '%';
      }


      setInterval(updateTime, 1000);
	  
function updatePercentage() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 0, 0); // 8 am
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 17, 0, 0); // 5 pm
  let percentage = 0;
  if (now >= start && now <= end) {
    percentage = Math.floor(((now - start) / (end - start)) * 100);
  } else if (now > end) {
    percentage = 100;
  }
  
  const loadingBar = document.getElementById('loading-bar');
  const percentageDisplay = document.getElementById('percentage');
  
  if (percentage < 25) {
    loadingBar.style.backgroundColor = 'platinum';
    loadingBar.style.backgroundImage = 'none';
    percentageDisplay.style.color = 'platinum';
  } else if (percentage >= 25 && percentage < 50) {
    loadingBar.style.backgroundColor = 'yellow';
    loadingBar.style.backgroundImage = 'none';
    percentageDisplay.style.color = 'yellow';
  } else if (percentage >= 50 && percentage < 75) {
    loadingBar.style.backgroundColor = 'red';
    loadingBar.style.backgroundImage = 'none';
    percentageDisplay.style.color = 'red';
  } else {
    loadingBar.style.backgroundColor = 'white';
    loadingBar.style.backgroundImage = 'linear-gradient(to right, #00FF00, #33CC33)';
    percentageDisplay.style.color = 'white';
  }
  
  percentageDisplay.textContent = `Loading: ${percentage}%`;
  
  loadingBar.style.width = `${percentage}%`;
}

 

// Call the updatePercentage function every second
setInterval(updatePercentage, 1000);