function generateQR() {
    const text = document.getElementById("qrText").value.trim();
    const qrSection = document.getElementById("qrSection");
    const qrCode = document.getElementById("qrcode");
    const errorMessage = document.getElementById("errorMessage");

    errorMessage.textContent = "";

    if (text === "") {
        errorMessage.textContent = "Please enter some text or a website URL!";
        qrSection.style.display = "none";
        return;
    }

    qrCode.innerHTML = "";

    new QRCode(qrCode, {
        text: text,
        width: 200,
        height: 200,
        colorDark: "#24264b",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    qrSection.style.display = "block";
}

function downloadQR() {
    const qrCode = document.getElementById("qrcode");
    const canvas = qrCode.querySelector("canvas");
    const image = qrCode.querySelector("img");

    let downloadURL;

    if (canvas) {
        downloadURL = canvas.toDataURL("image/png");
    } else if (image) {
        downloadURL = image.src;
    } else {
        alert("Please generate a QR code first!");
        return;
    }

    const link = document.createElement("a");
    link.href = downloadURL;
    link.download = "QR-Studio.png";
    link.click();
}
