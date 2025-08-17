// payment.js – Simulated payment gateway logic

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("paymentForm");
  const status = document.getElementById("paymentStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Basic validation via HTML pattern attributes is handled by browser
    // Extra manual check can be added here if needed

    status.style.color = "black";
    status.textContent = "Processing payment, please wait...";

    // Simulate payment processing delay
    setTimeout(() => {
      // Payment successful

      // Clear bookingSuccess flag
      localStorage.removeItem("bookingSuccess");

      // Optionally, clear all bookings or keep them
      // localStorage.removeItem("bookings");

      status.style.color = "green";
      status.textContent = "Payment successful! Redirecting to Home page...";

      setTimeout(() => {
        window.location.href = "index.html";
      }, 2000);
    }, 2000);
  });
});
