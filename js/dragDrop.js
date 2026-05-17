export default function initDragDrop(Log) {
  console.log(Log);
  const dropZones = document.querySelectorAll(".drag-drop");
  dropZones.forEach((dropZone, index) => {
    console.log(`Loop Started`);
    //picker
    const filePicker = dropZone.querySelector(".file-picker");
    const dropContent = dropZone.querySelector(".drop-content");
    const previewContainer = dropZone.querySelector(".preview-container");
    //dragOver
    dropZone.addEventListener("dragover", (event) => {
      event.preventDefault();
      if (event.dataTransfer && event.dataTransfer.types.includes("Files")) {
        dropZone.classList.add("dragover");
        console.log(`Box Index${index+1}:This box is operating Drag Over`);
      }
    });
    //dragLeave
    dropZone.addEventListener("dragleave", (event) => {
      if (
        event.clientY <= 0 ||
        event.clientX <= 0 ||
        event.clientX >= dropZone.innerWidth ||
        event.clientY >= dropZone.innerHeight
      ) {
        dropZone.classList.remove("dragover");
      }
    });

    //dragDrop
    dropZone.addEventListener("drop", (event) => {
      event.preventDefault();
      dropZone.classList.remove("dragover");
      if (event.dataTransfer.files.length) {
        filePicker.files = event.dataTransfer.files;
        handleFile(event.dataTransfer.files[0]);
      }
    });
    //
    filePicker.addEventListener("change", (event) => {
      if (event.target.files.length) {
        handleFile(event.target.files[0]);
      }
    });


    function handleFile(file) {
  if (!file.type.startsWith("image/")) {
    alert("Please upload an image file.");
    return;
  }
  const reader = new FileReader();
  reader.onload = (event) => {
    dropContent.style.display = "none";
    previewContainer.innerHTML = `<img src="${event.target.result}" alt="Preview" />`;
  };
  reader.readAsDataURL(file);
}

  });
}


