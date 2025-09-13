// pages/emergency.js
import { useEffect } from "react";

export default function Emergency() {
  useEffect(() => {
    // ---- Original JS converted for React ----

    const emergencyRequests = [
      {
        id: 1,
        patientName: "Ravi Kumar",
        bloodType: "O-",
        urgency: "critical",
        hospital: "Coimbatore Medical College",
        location: "Race Course Road",
        timePosted: "15 minutes ago",
        unitsNeeded: 3,
        contact: "+91-9876543210",
        condition: "Accident victim, massive blood loss",
      },
      {
        id: 2,
        patientName: "Priya Sharma",
        bloodType: "A+",
        urgency: "urgent",
        hospital: "Ganga Hospital",
        location: "Mettupalayam Road",
        timePosted: "2 hours ago",
        unitsNeeded: 2,
        contact: "+91-9876543211",
        condition: "Surgery complications",
      },
      {
        id: 3,
        patientName: "Child Patient",
        bloodType: "B-",
        urgency: "critical",
        hospital: "KMC Hospital",
        location: "Avanashi Road",
        timePosted: "45 minutes ago",
        unitsNeeded: 1,
        contact: "+91-9876543212",
        condition: "Pediatric emergency",
      },
    ];

    function showNotification(message, type = "success") {
      const notification = document.getElementById("notification");
      const text = document.getElementById("notification-text");
      notification.className = `notification ${type}`;
      text.textContent = message;
      notification.classList.add("show");
      setTimeout(() => notification.classList.remove("show"), type === "emergency" ? 6000 : 4000);
    }

    function displayEmergencyRequests() {
      const container = document.getElementById("emergency-requests");
      if (!container) return;
      container.innerHTML = emergencyRequests
        .map((r) => {
          const urgencyClass = `urgency-${r.urgency}-badge`;
          const borderColor =
            r.urgency === "critical" ? "#ff6b6b" : r.urgency === "urgent" ? "#f59e0b" : "#22c55e";
          return `
            <div class="request-card" style="border-left-color:${borderColor}">
              <div class="request-header">
                <h4>${r.patientName}</h4>
                <span class="request-urgency ${urgencyClass}">${r.urgency}</span>
              </div>
              <div class="blood-type-needed">🩸 ${r.bloodType} - ${r.unitsNeeded} Units</div>
              <div class="request-details">
                <div class="detail-row">🏥 ${r.hospital}</div>
                <div class="detail-row">📍 ${r.location}</div>
                <div class="detail-row">⏰ Posted ${r.timePosted}</div>
                <div class="detail-row">📞 ${r.contact}</div>
                <div class="detail-row">📋 ${r.condition}</div>
              </div>
              <div class="request-actions">
                <button class="btn-respond" onclick="window.respondToRequest(${r.id})">🤝 I Can Help</button>
                <button class="btn-share" onclick="window.shareRequest(${r.id})">📤 Share Request</button>
              </div>
            </div>`;
        })
        .join("");
    }

    window.respondToRequest = (id) => {
      const r = emergencyRequests.find((x) => x.id === id);
      if (r) {
        showNotification(`Connecting you with ${r.patientName}'s contact...`, "success");
        setTimeout(() =>
          alert(
            `Patient: ${r.patientName}\nHospital: ${r.hospital}\nPhone: ${r.contact}\n(You would call/WhatsApp in a real app.)`
          ), 1000);
      }
    };

    window.shareRequest = (id) => {
      const r = emergencyRequests.find((x) => x.id === id);
      if (r) showNotification("Sharing request on social media...", "success");
    };

    window.submitEmergencyRequest = () => {
      const patient = document.getElementById("patient-name").value;
      const phone = document.getElementById("contact-phone").value;
      const hosp = document.getElementById("hospital-name").value;
      const doctor = document.getElementById("doctor-name").value;
      const blood = document.querySelector('input[name="blood-type"]:checked')?.value;
      const urgency = document.querySelector('input[name="urgency"]:checked')?.value;

      if (!patient || !phone || !hosp || !doctor || !blood || !urgency) {
        showNotification("Please fill in all required fields", "emergency");
        return;
      }

      const btn = document.querySelector(".emergency-submit");
      const load = document.getElementById("submit-loading");
      btn.disabled = true;
      load.style.display = "inline-block";

      setTimeout(() => {
        btn.disabled = false;
        load.style.display = "none";
        showNotification("🚨 EMERGENCY REQUEST SENT!", "emergency");
      }, 2000);
    };

    displayEmergencyRequests();
    setInterval(displayEmergencyRequests, 30000);
    const critical = document.getElementById("critical");
    if (critical) critical.checked = true;
  }, []);

  return (
    <>
      {/* ---- HTML Markup kept intact ---- */}
      <header>
        <nav className="container">
          <a href="/" className="logo">BloodConnect</a>
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="#">Find Donors</a></li>
            <li><a href="#">Blood Banks</a></li>
            <li><a href="#">Donate</a></li>
            <li><a href="#" className="active">Emergency</a></li>
          </ul>
        </nav>
      </header>

      <main className="main-content">
        {/* Emergency header */}
        <div className="container">
          <div className="emergency-header">
            <h1>EMERGENCY BLOOD REQUEST</h1>
            <p>Every second counts - Request blood immediately</p>
          </div>

          {/* Emergency Form */}
          <section className="emergency-form-section">
            <div className="urgency-indicator">
              CRITICAL: Emergency blood needed - Immediate response required
            </div>
            <h2 style={{textAlign:'center',color:'#333'}}>Submit Emergency Blood Request</h2>

            <div className="emergency-form">
              <div className="form-group">
                <label>Patient Name *</label>
                <input id="patient-name" required />
              </div>
              <div className="form-group">
                <label>Emergency Contact *</label>
                <input id="contact-phone" required />
              </div>
              <div className="form-group">
                <label>Hospital/Location *</label>
                <input id="hospital-name" required />
              </div>
              <div className="form-group">
                <label>Doctor/Contact Person *</label>
                <input id="doctor-name" required />
              </div>

              {/* Blood type and urgency simplified */}
              <div className="form-group full-width">
                <label>Blood Type *</label>
                {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(b=>(
                  <label key={b}><input type="radio" name="blood-type" value={b}/> {b}</label>
                ))}
              </div>

              <div className="form-group">
                <label>Units Needed</label>
                <select id="units-needed"><option>1</option><option>2</option><option>3</option></select>
              </div>

              <div className="form-group">
                <label>Urgency *</label>
                <label><input type="radio" name="urgency" id="critical" value="critical"/>Critical</label>
                <label><input type="radio" name="urgency" value="urgent"/>Urgent</label>
                <label><input type="radio" name="urgency" value="routine"/>Routine</label>
              </div>

              <div className="form-group full-width">
                <label>Additional Details</label>
                <textarea id="additional-details" rows="3"></textarea>
              </div>
            </div>

            <button className="emergency-submit" onClick={()=>window.submitEmergencyRequest()}>
              🚨 SEND EMERGENCY REQUEST
              <span id="submit-loading" className="loading" style={{display:'none'}}></span>
            </button>
          </section>

          {/* Active Requests */}
          <section className="active-requests-section">
            <h2 style={{textAlign:'center'}}>Active Emergency Requests</h2>
            <div id="emergency-requests" className="requests-grid"></div>
          </section>
        </div>
      </main>

      <div id="notification" className="notification">
        <span id="notification-text"></span>
      </div>

      {/* Bring over your original CSS */}
      <style jsx>{`
        /* Paste your big CSS here if desired, or import a CSS file */
      `}</style>
    </>
  );
}
