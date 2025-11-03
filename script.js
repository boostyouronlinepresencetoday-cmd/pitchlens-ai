const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("file-input");
const uploadStatus = document.getElementById("upload-status");
dropZone.addEventListener("click", () => fileInput.click());
dropZone.addEventListener("dragover", (e) => { e.preventDefault(); dropZone.style.background = "#eef3ff"; });
dropZone.addEventListener("dragleave", () => { dropZone.style.background = "#fff"; });
dropZone.addEventListener("drop", (e) => { e.preventDefault(); const file = e.dataTransfer.files[0]; handleFile(file); });
fileInput.addEventListener("change", (e) => { const file = e.target.files[0]; handleFile(file); });
function handleFile(file) {
  if (!file) return;
  if (!["application/pdf", "application/vnd.ms-powerpoint", "application/vnd.openxmlformats-officedocument.presentationml.presentation"].includes(file.type)) {
    uploadStatus.textContent = "Please upload a PDF or PowerPoint file.";
    return;
  }
  uploadStatus.textContent = `Uploading "${file.name}"...`;
  setTimeout(() => {
    uploadStatus.textContent = "AI summary generated successfully. Preview below.";
    document.getElementById("preview").scrollIntoView({ behavior: "smooth" });
  }, 1500);
}