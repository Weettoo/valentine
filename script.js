const yes = document.getElementById("yes");
const no = document.getElementById("no");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close");

let noMoves = 0;

yes.addEventListener("click", () => {
  modal.hidden = false;
  confettiHearts(22);
});

closeBtn.addEventListener("click", () => {
  modal.hidden = true;
});

no.addEventListener("mouseenter", () => {
  // le bouton "Non" fuit la souris 😈
  noMoves++;
  const maxX = window.innerWidth - no.offsetWidth - 20;
  const maxY = window.innerHeight - no.offsetHeight - 20;

  const x = Math.max(10, Math.floor(Math.random() * maxX));
  const y = Math.max(10, Math.floor(Math.random() * maxY));

  no.style.position = "fixed";
  no.style.left = x + "px";
  no.style.top  = y + "px";

  if (noMoves >= 6) {
    no.textContent = "Bon… OK 😭";
  }
});

function confettiHearts(n=18){
  for(let i=0;i<n;i++){
    const s = document.createElement("div");
    s.textContent = Math.random() > .5 ? "💖" : "💘";
    s.style.position = "fixed";
    s.style.left = (Math.random()*100) + "vw";
    s.style.top = "-20px";
    s.style.fontSize = (16 + Math.random()*18) + "px";
    s.style.transform = `rotate(${Math.random()*60-30}deg)`;
    s.style.transition = "transform 2.2s linear, top 2.2s linear, opacity 2.2s linear";
    s.style.zIndex = 10;
    document.body.appendChild(s);

    requestAnimationFrame(() => {
      s.style.top = "110vh";
      s.style.opacity = "0";
      s.style.transform += ` translateX(${(Math.random()*160-80)}px)`;
    });

    setTimeout(() => s.remove(), 2300);
  }
}
