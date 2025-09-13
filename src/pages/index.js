// pages/index.js
import Head from "next/head";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // === All the JavaScript from the <script> tag ===

    let currentUser = null;
    let searchResults = [];

    function showNotification(message) {
      const notification = document.getElementById("notification");
      const notificationText = document.getElementById("notification-text");

      notificationText.textContent = message;
      notification.classList.add("show");

      setTimeout(() => {
        notification.classList.remove("show");
      }, 4000);
    }

    function emergencyRequest() {
      showNotification(
        "Emergency request activated! Notifying nearby donors and blood banks..."
      );
      setTimeout(() => {
        showNotification("5 compatible donors found within 3km radius!");
      }, 2000);
      setTimeout(() => {
        showNotification("2 blood banks have confirmed immediate availability!");
      }, 4000);
    }

    function searchDonors() {
      const bloodType = document.getElementById("blood-type").value;
      const location = document.getElementById("location").value;
      const urgency = document.getElementById("urgency").value;

      if (!bloodType) {
        showNotification("Please select a blood type first");
        return;
      }

      document.getElementById("search-text").style.display = "none";
      document.getElementById("search-loading").style.display = "inline-block";

      setTimeout(() => {
        document.getElementById("search-text").style.display = "inline-block";
        document.getElementById("search-loading").style.display = "none";

        const donorCount = Math.floor(Math.random() * 20) + 5;
        showNotification(
          `Found ${donorCount} compatible ${bloodType} donors nearby!`
        );
        updateDashboard();
      }, 2000);
    }

    function showLogin() {
      showNotification("Login functionality - Would integrate with Aadhaar verification");
    }

    function showRegister() {
      showNotification("Registration with Aadhaar verification - Preventing fraud");
    }

    function registerDonor() {
      showNotification("Donor registration started - Aadhaar verification required");
    }

    function findBlood() {
      document.getElementById("blood-type").focus();
      showNotification("Enter your blood type requirements");
    }

    function viewDonors() {
      showNotification("Loading donor profiles with eligibility status...");
    }

    function viewBloodBanks() {
      showNotification("Loading blood bank locations with live stock data...");
    }

    function viewEmergencies() {
      showNotification("Loading active emergency requests in your area...");
    }

    function updateLocation() {
      const location = document.getElementById("location").value;
      if (location.length > 3) {
        showNotification(`Searching in ${location} area...`);
      }
    }

    function updateDashboard() {
      const bloodStock = document.getElementById("blood-stock");
      const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
      const statuses = ["High", "Low", "Critical", "Available"];
      const colors = ["#48bb78", "#ed8936", "#e53e3e", "#48bb78"];

      setTimeout(() => {
        bloodStock.innerHTML = bloodTypes.slice(0, 4).map((type) => {
          const idx = Math.floor(Math.random() * statuses.length);
          return `
            <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
              <span>${type}</span>
              <span style="color: ${colors[idx]}; font-weight: bold;">${statuses[idx]}</span>
            </div>
          `;
        }).join("");
      }, 1000);
    }

    document.addEventListener("DOMContentLoaded", function () {
      setInterval(updateDashboard, 30000);
      setTimeout(() => {
        showNotification("Welcome to BloodConnect - Your life-saving platform is ready!");
      }, 1000);
    });

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Expose functions to window so onClick attributes can call them
    Object.assign(window, {
      emergencyRequest,
      searchDonors,
      showLogin,
      showRegister,
      registerDonor,
      findBlood,
      viewDonors,
      viewBloodBanks,
      viewEmergencies,
      updateLocation
    });
  }, []);

  return (
    <>
      <Head>
        <title>BloodConnect - Smart Blood Donation Platform</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Move the long <style> block to a CSS file in /public/css if you prefer */}
        <style>{`
          /* paste your full CSS here (same as in your <style> tag) */
        `}</style>
      </Head>

      {/* Body content below */}
      <header>
        <nav className="container">
          <a href="#" className="logo">BloodConnect</a>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="find-donors.html">Find Donors</a></li>
            <li><a href="blood-banks.html">Blood Banks</a></li>
            <li><a href="donate.html">Donate</a></li>
            <li><a href="emergency.html">Emergency</a></li>
          </ul>
          <div className="auth-buttons">
            <a href="#" className="btn btn-outline" onClick={() => window.showLogin()}>Login</a>
            <a href="#" className="btn btn-primary" onClick={() => window.showRegister()}>Register</a>
          </div>
        </nav>
      </header>

      {/* --- paste the rest of your HTML body here,
           changing inline onclick="function()" to onClick={() => window.function()} --- */}

      {/* Notification */}
      <div id="notification" className="notification">
        <span id="notification-text"></span>
      </div>
    </>
  );
}
