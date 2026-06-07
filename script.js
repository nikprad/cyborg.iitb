const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$";

document.querySelector(".glitch-text").onmouseover = event => {  
  let iteration = 0;
  let interval;
  
  clearInterval(interval);
  
  interval = setInterval(() => {
    event.target.innerText = event.target.innerText
      .split("")
      .map((letter, index) => {
        if(index < iteration) {
          return event.target.dataset.value;
        }
      
        return letters[Math.floor(Math.random() * 37)]
      })
      .join("");
    
    if(iteration >= event.target.dataset.value.length){ 
      clearInterval(interval);
    }
    
    iteration += 1 / 3;
  }, 30);
};
