let generatedCaptcha = "";

function generateCaptcha() {
    const canvas = document.getElementById("captchaCanvas");
    const ctx = canvas.getContext("2d");

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    generatedCaptcha = "";
    for (let i = 0; i < 6; i++) {
        generatedCaptcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ecf0f1";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = "26px Arial";
    ctx.fillStyle = "#2c3e50";
    for (let i = 0; i < generatedCaptcha.length; i++) {
        const x = 20 + i * 20;
        const y = 30 + Math.random() * 10;
        const letter = generatedCaptcha.charAt(i);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((Math.random() - 0.5) * 0.4);
        ctx.fillText(letter, 0, 0);
        ctx.restore();
    }

    for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = "#bdc3c7";
        ctx.beginPath();
        ctx.moveTo(Math.random() * 150, Math.random() * 50);
        ctx.lineTo(Math.random() * 150, Math.random() * 50);
        ctx.stroke();
    }
}

function validateForm() {
    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;
    const course = document.getElementById("course").value;
    const address = document.getElementById("address").value.trim();
    const captchaInput = document.getElementById("captchaInput").value.trim();

    const consent = document.getElementById("consentCheckbox").checked;
    if (!consent) {
        alert("You must agree to receive information from AMC Engineering College.");
        return false;
    }

    if (!name || !email || !phone || !dob || !course || !address || !captchaInput) {
        alert("Please fill out all fields.");
        return false;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return false;
    }

    if (captchaInput !== generatedCaptcha) {
        alert("Incorrect CAPTCHA. Please try again.");
        generateCaptcha();
        return false;
    }

    const preview = document.getElementById("preview");
    preview.style.display = "block";
    preview.innerHTML = `
    <h3>Application Preview</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Date of Birth:</strong> ${dob}</p>
    <p><strong>Course:</strong> ${course}</p>
    <p><strong>Address:</strong> ${address}</p>
  `;

    return false;
}

window.onload = generateCaptcha;