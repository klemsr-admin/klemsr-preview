document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const data = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value,
  };
  try {
    const res = await fetch("https://gk2ybebeoe.execute-api.ap-southeast-2.amazonaws.com/Prod/contactus_send_email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      alert("Thank you! Your message has been sent.");
      form.reset();
    } else {
      alert("Something went wrong.");
    }
  } catch (error) {
    console.error("Fetch error:", error);
    alert("An error occurred while sending your message.");
  }
});