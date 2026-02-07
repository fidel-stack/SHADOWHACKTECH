//hambuger menu

//Form for data input
      const form = document.getElementById("contact-form");
      const popup = document.getElementById("popup");
      const closeBtn = document.getElementById("close-btn");
      const submitBtn = document.getElementById("sendBtn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });

    if (response.ok) {
      form.reset();
      popup.style.display = "flex";
    } else {
      alert("Something went wrong. Please try again.");
    }
  } catch {
    alert("Network error. Try again later.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send";
  }
});
  closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
  });