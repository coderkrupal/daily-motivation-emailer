const form = document.getElementById("subscribeForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;

  message.textContent = "⏳ Subscribing...";
  message.style.color = "black";

  try {
    const res = await fetch("/subscribe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    message.textContent = data.message;
    message.style.color = "green";
    form.reset();
  } catch (err) {
    message.textContent = "❌ Something went wrong";
    message.style.color = "red";
  }
});
