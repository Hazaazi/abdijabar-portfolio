const contactForm = document.getElementById("whatsapp-form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  // Replace this with your WhatsApp number
  const phoneNumber = "+252617221199";

  const whatsappMessage =
    `Hello, my name is ${name}.\n` +
    `My email: ${email}\n` +
    `Subject: ${subject}\n` +
    `Message: ${message}`;

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");
});
