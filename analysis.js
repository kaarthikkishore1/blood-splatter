document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("analysisForm");
    const resultContent = document.getElementById("resultContent");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const age = parseInt(document.getElementById("analysisAge").value);
        const weight = parseFloat(document.getElementById("analysisWeight").value);
        const bp = document.getElementById("analysisBP").value;
        const hb = parseFloat(document.getElementById("analysisHb").value);
        const lastDonation = document.getElementById("analysisLastDonation").value;

        const systolic = parseInt(bp.split("/")[0]);
        const diastolic = parseInt(bp.split("/")[1]);

        let messages = [];
        let riskLevel = "Low";
        let eligible = true;

        /* ================= AGE CHECK ================= */

        if (age < 18 || age > 60) {
            eligible = false;
            riskLevel = "High";
            messages.push("Age not within 18-60 years range.");
        }

        /* ================= WEIGHT CHECK ================= */

        if (weight < 50) {
            eligible = false;
            riskLevel = "High";
            messages.push("Weight must be at least 50kg.");
        }

        /* ================= BLOOD PRESSURE CHECK ================= */

        if (systolic < 90 || systolic > 140 || diastolic < 60 || diastolic > 90) {
            riskLevel = "Medium";
            messages.push("Blood pressure outside normal donation range.");
        }

        /* ================= HEMOGLOBIN CHECK ================= */

        if (hb < 12.5) {
            eligible = false;
            riskLevel = "High";
            messages.push("Hemoglobin too low for safe donation.");
        }

        /* ================= LAST DONATION CHECK ================= */

        if (lastDonation) {
            const lastDate = new Date(lastDonation);
            const today = new Date();
            const diffDays = (today - lastDate) / (1000 * 60 * 60 * 24);

            if (diffDays < 90) {
                eligible = false;
                riskLevel = "Medium";
                messages.push("Must wait at least 90 days between donations.");
            }
        }

        /* ================= FINAL RESULT ================= */

        let statusColor = eligible ? "#00ff88" : "#ff4d4d";

        resultContent.innerHTML = `
            <h2 style="color:${statusColor};">
                ${eligible ? "Eligible for Donation ✅" : "Not Eligible ❌"}
            </h2>

            <p style="margin-top:10px;">
                Risk Level: 
                <strong style="color:${riskLevel === "High" ? "#ff1a1a" : riskLevel === "Medium" ? "#ff9900" : "#00ff88"}">
                    ${riskLevel}
                </strong>
            </p>

            <div style="margin-top:15px;">
                ${messages.length > 0 
                    ? "<ul>" + messages.map(m => `<li>${m}</li>`).join("") + "</ul>"
                    : "<p>All health parameters within safe donation range.</p>"
                }
            </div>
        `;
    });

});
