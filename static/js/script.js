// script.js

document.addEventListener("DOMContentLoaded", () => {
  const diyaWrap = document.getElementById("diyaWrap");
  const greetingEl = document.getElementById("greeting");
  const diyaSound = document.getElementById("diyaSound");

  // Get wish from server-rendered data
  const wish = greetingEl.dataset.wish || "Happy Diwali!";

  // typewriter effect
  function typeText(el, text, speed=30) {
    el.textContent = "";
    let i = 0;
    const id = setInterval(() => {
      el.textContent += text.charAt(i);
      i++;
      if (i >= text.length) clearInterval(id);
    }, speed);
  }

  // initial show (soft delay)
  setTimeout(() => typeText(greetingEl, wish, 28), 800);

  // Light the diya (only once per click, but allow re-lighting)
  let isLit = false;
  diyaWrap.addEventListener("click", () => {
    isLit = !isLit;
    if (isLit) {
      diyaWrap.classList.add("lit");
      // play sound if available and allowed
      if (diyaSound && diyaSound.canPlayType) {
        try { diyaSound.currentTime = 0; diyaSound.play(); } catch(e){}
      }
      // brighten background briefly
      document.body.animate([{filter: "brightness(0.9)"}, {filter: "brightness(1.06)"}, {filter: "brightness(0.98)"}], {duration:900, easing:'ease-out'});
      // show fireworks near diya
      startFireworks();
      // re-type greeting for emphasis
      typeText(greetingEl, wish + " — Light is on ✨", 22);
    } else {
      diyaWrap.classList.remove("lit");
      typeText(greetingEl, wish, 28);
    }
  });

  /* Simple fireworks (canvas overlay) */
  function startFireworks() {
    if (document.getElementById('fwCanvas')) return; // avoid duplicates
    const canvas = document.createElement('canvas');
    canvas.id = 'fwCanvas';
    canvas.style.position = 'fixed';
    canvas.style.left = 0;
    canvas.style.top = 0;
    canvas.style.pointerEvents = 'none';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    class Particle {
      constructor(x,y, color){
        this.x = x; this.y = y;
        this.vx = (Math.random()-0.5)*6;
        this.vy = (Math.random()-1.5)*6;
        this.life = 60 + Math.random()*20;
        this.age = 0;
        this.color = color;
        this.size = 2 + Math.random()*3;
      }
      step(){
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.08; // gravity
        this.age++;
      }
      draw(ctx){
        ctx.globalAlpha = Math.max(0, 1 - this.age/this.life);
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
        ctx.fill();
      }
    }

    const colors = ['#ffd54a','#ffb347','#ff8a65','#ffe082','#ffd180'];
    let particles = [];

    // spawn a burst near center top of diya wrap
    const rect = document.getElementById('diyaWrap').getBoundingClientRect();
    const originX = rect.left + rect.width/2;
    const originY = rect.top + rect.height/2;

    for (let i=0;i<60;i++){
      particles.push(new Particle(originX, originY, colors[Math.floor(Math.random()*colors.length)]));
    }

    let frames = 0;
    function loop(){
      frames++;
      ctx.clearRect(0,0,canvas.width, canvas.height);
      particles.forEach(p => { p.step(); p.draw(ctx); });
      particles = particles.filter(p => p.age < p.life);
      if (frames < 120) requestAnimationFrame(loop);
      else {
        // fade out canvas
        const fade = canvas.animate([{opacity:1},{opacity:0}], {duration:450, fill:'forwards'});
        fade.onfinish = () => canvas.remove();
      }
    }
    loop();
  }

  // adapt canvas size on resize
  window.addEventListener('resize', () => {
    const canvas = document.getElementById('fwCanvas');
    if (canvas) { canvas.width = innerWidth; canvas.height = innerHeight; }
  });

});
