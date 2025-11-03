// PitchLens AI Frontend Integration Script

const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("file-input");
const uploadStatus = document.getElementById("upload-status");

// ✅ Replace this URL after your Render deployment:
const API_URL = "https://pitchlens-backend.onrender.com/analyze";

dropZone.addEventListener("click", () => fileInput.click());

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.style.background = "#eef3ff";
});

dropZone.addEventListener("dragleave", () => {
  dropZone.style.background = "#fff";
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  const file = e.dataTransfer.files[0];
  handleFile(file);
});

fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  handleFile(file);
});

function handleFile(file) {
  if (!file) return;

  // Restrict file types to PDF and PowerPoint
  const allowed = [
    "application/pdf",
    "application/vnd.ms-powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation"
  ];

  if (!allowed.includes(file.type)) {
    uploadStatus.textContent = "Please upload a PDF or PowerPoint file.";
    return;
  }

  const formData = new FormData();
  formData.append("file", file);

  uploadStatus.textContent = "Analyzing your pitch deck...";

  fetch(API_URL, {
    method: "POST",
    body: formData,
  })
    .then((res) => {
      if (!res.ok) throw new Error("Network error");
      return res.json();
    })
    .then((data) => {
      uploadStatus.innerHTML = `
        ✅ <b>AI Summary:</b> ${data.summary}<br>
        <b>Clarity:</b> ${data.clarity}/100<br>
        <b>Strength:</b> ${data.strength}<br>
        <b>Red Flag:</b> ${data.flag}
      `;
      document.getElementById("preview").scrollIntoView({ behavior: "smooth" });
    })
    .catch(() => {
      uploadStatus.textContent = "Error analyzing file. Please try again later.";
    });
}
