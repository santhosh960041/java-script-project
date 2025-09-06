window.addEventListener('DOMContentLoaded', () => {
  // ✅ Initialize EmailJS (replace with your actual public key)
  emailjs.init("K4XeeLwGC82hARhAo");

  window.showForm = function () {
    document.getElementById('form-overlay').style.display = 'flex';
  };

  window.handleSubmit = function (event) {
    event.preventDefault();

    const messagename = document.getElementById("messagename");
    const messageemail = document.getElementById("messageemail");
    const messagenumber = document.getElementById("messagenumber");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");

    let isValid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";

    if (messagename.value.trim().length < 2) {
      nameError.textContent = "Please enter at least 2 characters.";
      isValid = false;
    }

    const phonePattern = /^\d{10}$/;
    if (!phonePattern.test(messagenumber.value.trim())) {
      phoneError.textContent = "Enter a valid 10-digit phone number.";
      isValid = false;
    }

    const emailInput = messageemail.value.trim().toLowerCase();
    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailPattern.test(emailInput)) {
      emailError.textContent = "Enter a valid email address.";
      isValid = false;
    }

    if (!isValid) return false;

    // ✅ Send the form using EmailJS
    emailjs.sendForm('service_zlr59tw', 'template_oibdtls', document.getElementById("contact-forms"))
      .then(() => {
        alert("Message sent!");
        document.getElementById("contact-form").reset();
        closeform();
      }, (error) => {
        alert("Failed to send message.");
        console.error(error);
      });

    return false;
  };
});
