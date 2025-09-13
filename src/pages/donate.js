// pages/donate.js
import Head from "next/head";
import { useEffect } from "react";

export default function Donate() {
  useEffect(() => {
    // ========== Original <script> logic ==========
    // Set minimum date to tomorrow
    const dateInput = document.getElementById("preferred-date");
    if (dateInput) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      dateInput.min = tomorrow.toISOString().split("T")[0];
    }

    function showNotification(message) {
      const n = document.getElementById("notification");
      const t = document.getElementById("notification-text");
      t.textContent = message;
      n.classList.add("show");
      setTimeout(() => n.classList.remove("show"), 4000);
    }

    function scrollToAppointment() {
      document
        .querySelector(".appointment-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }

    function contactSupport() {
      showNotification("Redirecting to support... Phone: +91-422-BLOODCONNECT");
    }

    function checkEligibility() {
      const age = document.querySelector('input[name="age"]:checked')?.value;
      const weight = document.querySelector('input[name="weight"]:checked')?.value;
      const health = document.querySelector('input[name="health"]:checked')?.value;
      const lastDonation = document.querySelector(
        'input[name="lastDonation"]:checked'
      )?.value;

      if (!age || !weight || !health || !lastDonation) {
        showNotification("Please answer all questions to check eligibility");
        return;
      }

      const resultDiv = document.getElementById("eligibility-result");
      let isEligible = true;
      let messages = [];

      if (age === "no") {
        isEligible = false;
        messages.push("Age requirement not met (18-65 years)");
      }
      if (weight === "no") {
        isEligible = false;
        messages.push("Minimum weight requirement not met (50 kg)");
      }
      if (health === "no") {
        isEligible = false;
        messages.push("Must be in good health to donate");
      }
      if (lastDonation === "no") {
        isEligible = false;
        messages.push("Must wait at least 3 months between donations");
      }

      if (isEligible) {
        resultDiv.innerHTML = `
          <div class="result-card">
            <h3 style="color:#48bb78;margin-bottom:1rem;">🎉 You're Eligible to Donate!</h3>
            <p>Great news! You meet all the basic requirements for blood donation.</p>
            <p style="margin-top:1rem;">Ready to save lives? Book your appointment below!</p>
            <button class="btn btn-primary" onclick="window.scrollToAppointment()" style="margin-top:1rem;">
              Book Appointment Now
            </button>
          </div>`;
      } else {
        resultDiv.innerHTML = `
          <div class="result-card not-eligible">
            <h3 style="color:#e53e3e;margin-bottom:1rem;">❌ Not Eligible Currently</h3>
            <p>Based on your answers, you're not eligible to donate at this time:</p>
            <ul style="text-align:left;margin:1rem 0;">
              ${messages.map((m) => `<li>${m}</li>`).join("")}
            </ul>
            <p>Please consult with our medical team for specific questions about eligibility.</p>
            <button class="btn btn-primary" onclick="window.contactSupport()" style="margin-top:1rem;">
              Contact Support
            </button>
          </div>`;
      }
      resultDiv.style.display = "block";
      resultDiv.scrollIntoView({ behavior: "smooth" });
    }

    function bookAppointment() {
      const name = document.getElementById("donor-name").value;
      const phone = document.getElementById("donor-phone").value;
      const email = document.getElementById("donor-email").value;
      const bloodType = document.getElementById("donor-blood-type").value;
      const location = document.getElementById("preferred-location").value;
      const date = document.getElementById("preferred-date").value;
      const time = document.getElementById("preferred-time").value;

      if (!name || !phone || !email || !bloodType || !location || !date || !time) {
        showNotification("Please fill in all required fields");
        return;
      }

      showNotification("Booking your appointment...");
      setTimeout(() => {
        showNotification(
          "🎉 Appointment booked successfully! Check your email for confirmation."
        );
        [
          "donor-name",
          "donor-phone",
          "donor-email",
          "donor-blood-type",
          "preferred-location",
          "preferred-date",
          "preferred-time",
          "special-notes",
        ].forEach((id) => (document.getElementById(id).value = ""));
        setTimeout(() => {
          showNotification(
            "Appointment details sent via SMS and Email. See you soon, hero! 🩸"
          );
        }, 3000);
      }, 2000);
    }

    // expose for inline JSX onClick calls
    Object.assign(window, {
      checkEligibility,
      scrollToAppointment,
      contactSupport,
      bookAppointment,
    });
  }, []);

  return (
    <>
      <Head>
        <title>Donate Blood - BloodConnect</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>{`
          /* ====== Paste your full CSS from <style> here ====== */
          /* For brevity, include your entire style block exactly as in the HTML */
        `}</style>
      </Head>

      {/* ----- Body Markup (same structure, JSX-ready) ----- */}
      <header>
        <nav className="container">
          <a href="/" className="logo">BloodConnect</a>
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/find-donors">Find Donors</a></li>
            <li><a href="/blood-banks">Blood Banks</a></li>
            <li><a href="/donate" className="active">Donate</a></li>
            <li><a href="/emergency">Emergency</a></li>
          </ul>
        </nav>
      </header>

      <main className="main-content">
        {/* ---- copy the entire <main> body from your HTML here ----
             Make sure to change every onclick="fn()" to
             onClick={() => window.fn()} in JSX */}
      </main>

      <div id="notification" className="notification">
        <span id="notification-text"></span>
      </div>
    </>
  );
}
