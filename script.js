// Preview video, sound button, gaming cursor and 2.5D tilt
document.querySelectorAll(".media").forEach(box => {
  const video = box.querySelector("video");
  const sound = box.querySelector(".sound");
  const play = () => { box.classList.add("playing"); video.play().catch(() => box.classList.remove("playing")); };
  const stop = () => { box.classList.remove("playing"); video.pause(); };

  sound.addEventListener("click", () => {
    video.muted = !video.muted;
    sound.textContent = video.muted ? "Sound off" : "Sound on";
    play();
  });

  if (!box.classList.contains("hover")) return;
  box.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") play(); });
  box.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") stop(); });
  box.querySelector(".cover").addEventListener("click", play); // touch screens
});

if (matchMedia("(pointer: fine)").matches) {
  const cursor = document.getElementById("cursor");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  addEventListener("mousemove", e => {
    document.documentElement.classList.add("gaming");
    cursor.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    cursor.classList.toggle("hot", !!e.target.closest("a,button,.hover"));
    if (calm) return;
    document.querySelectorAll(".tilt").forEach(t => {
      const r = t.getBoundingClientRect();
      t.style.transform = t.contains(e.target)
        ? `rotateY(${((e.clientX - r.left) / r.width - .5) * 8}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 8}deg)` : "";
    });
  });
}
