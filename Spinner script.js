function handleClick() {
        const button = document.querySelector('.button');
        button.classList.add('clicked');
        setTimeout(() => {
          window.location.href = 'www.google.com';
        }, 1000); }
		
		

			function addOverlay() {
		document.querySelector(".box").classList.add("overlay");
		}

		function removeOverlay() {
		document.querySelector(".box").classList.remove("overlay");
		}
	window.addEventListener("load", function() {
  var box = document.querySelector(".box");
  var heading = box.querySelector("h2");
  var span = box.querySelector("span");

  box.addEventListener("mouseover", function() {
    heading.style.display = "none";
    span.textContent = "Hovered!";
  });

  box.addEventListener("mouseout", function() {
    heading.style.display = "block";
    span.textContent = "";
  });

  box.addEventListener("click", function() {
    handleClick();
  });
});

function addOverlay() {
  var flame = document.querySelector(".flame");
  flame.style.display = "block";
}

function removeOverlay() {
  var flame = document.querySelector(".flame");
  flame.style.display = "none";
}