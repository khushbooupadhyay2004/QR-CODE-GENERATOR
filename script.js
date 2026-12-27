const qrText = document.getElementById("qrText");
const qrSection = document.getElementById("qrSection");
const errorMessage = document.getElementById("errorMessage");

function generateQR() {

    const text = qrText.value.trim();

    if (text === "") {
        errorMessage.textContent =
            "Please enter some text or URL!";

        qrSection.style.display = "none";
        return;
    }

    errorMessage.textContent = "";

    const qrContainer = document.getElementById("qrcode");

    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: text,
        width: 200,
        height: 200,
        colorDark: "#111827",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    qrSection.style.display = "block";
}

function downloadQR() {

    const qrContainer = document.getElementById("qrcode");

    const canvas = qrContainer.querySelector("canvas");

    if (!canvas) {
        errorMessage.textContent =
            "Please generate QR code first!";
        return;
    }

    const link = document.createElement("a");

    link.download = "my-qr-code.png";

    link.href = canvas.toDataURL("image/png");

    link.click();
}