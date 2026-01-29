const API_URL = "https://fedskillstest.coalitiontechnologies.workers.dev";

const auth = btoa("coalition:skills-test");

async function loadPatient() {
  try {
    const response = await fetch(API_URL, {
      headers: {
        "Authorization": `Basic ${auth}`
      }
    });

    const patients = await response.json();

    const jessica = patients.find(p => p.name === "Jessica Taylor");
    if (!jessica) return;

    populateProfile(jessica);
    populateVitals(jessica.diagnosis_history[0]);
    renderChart(jessica.diagnosis_history);

  } catch (err) {
    console.error("API Error:", err);
  }
}

function populateProfile(p) {
  document.getElementById("name").textContent = p.name;
  document.getElementById("dob").textContent = p.date_of_birth;
  document.getElementById("gender").textContent = p.gender;
  document.getElementById("phone").textContent = p.phone_number;
  document.getElementById("emergency").textContent = p.emergency_contact;
  document.getElementById("insurance").textContent = p.insurance_type;
  document.getElementById("profilePic").src = p.profile_picture;
}

function populateVitals(v) {
  document.getElementById("heartRate").textContent = `${v.heart_rate.value} bpm`;
  document.getElementById("respiratory").textContent = `${v.respiratory_rate.value} bpm`;
  document.getElementById("temperature").textContent = `${v.temperature.value} °F`;
}

function renderChart(history) {
  const labels = history.map(h => `${h.month} ${h.year}`);
  const systolic = history.map(h => h.blood_pressure.systolic.value);
  const diastolic = history.map(h => h.blood_pressure.diastolic.value);

  new Chart(document.getElementById("bpChart"), {
    type: "line",
    data: {
      labels,
      datasets: [
        { label: "Systolic", data: systolic, tension: 0.4 },
        { label: "Diastolic", data: diastolic, tension: 0.4 }
      ]
    }
  });
}

loadPatient();