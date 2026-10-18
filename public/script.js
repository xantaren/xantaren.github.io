document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Taskbar Clock ---------- */
  const clockEl = document.getElementById("taskbar-clock")
  function updateClock() {
    const now = new Date()
    clockEl.textContent = now.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    })
  }
  updateClock()
  setInterval(updateClock, 1000)

  /* ---------- Message Entrance Animation ---------- */
  const msgs = document.querySelectorAll(".chat-msg, .chat-time")
  msgs.forEach((msg, i) => {
    msg.style.opacity = "0"
    msg.style.transform = "translateY(16px)"
    msg.style.transition = "opacity 0.5s ease, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)"
    setTimeout(() => {
      msg.style.opacity = "1"
      msg.style.transform = "translateY(0)"
    }, 250 + i * 160)
  })

  /* ---------- Scene Selector ---------- */
  const scenes = document.querySelectorAll(".scene-thumb")
  const chatArea = document.querySelector(".msn-chat")
  scenes.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      scenes.forEach((s) => s.classList.remove("active"))
      thumb.classList.add("active")
      const bg = thumb.dataset.bg
      if (bg && chatArea) chatArea.style.background = bg
    })
  })

  /* ---------- Nudge Effect ---------- */
  const nudgeBtn = document.getElementById("nudge-btn")
  const msnWindow = document.querySelector(".msn-window")
  if (nudgeBtn && msnWindow) {
    nudgeBtn.addEventListener("click", () => {
      msnWindow.classList.add("nudge")
      setTimeout(() => msnWindow.classList.remove("nudge"), 600)
    })
  }

  /* ---------- Typing indicator simulation ---------- */
  // Find the first received message and prepend a brief typing indicator
  const firstReceived = document.querySelector(".chat-msg.received")
  if (firstReceived) {
    const indicator = document.createElement("div")
    indicator.className = "chat-msg received typing-msg"
    indicator.innerHTML = `
      <div class="chat-avatar jayson" aria-hidden="true">JL</div>
      <div class="chat-content">
        <div class="chat-bubble typing-bubble">
          <span class="t-dot"></span><span class="t-dot"></span><span class="t-dot"></span>
        </div>
      </div>
    `
    indicator.style.opacity = "0"
    firstReceived.parentNode.insertBefore(indicator, firstReceived)

    setTimeout(() => {
      indicator.style.transition = "opacity 0.3s"
      indicator.style.opacity = "1"
    }, 400)

    setTimeout(() => {
      indicator.style.opacity = "0"
      setTimeout(() => indicator.remove(), 300)
    }, 1800)
  }
})
