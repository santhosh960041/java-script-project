document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const phone = document.getElementById("phone");
    const email = document.getElementById("email");

    const nameError = document.getElementById("name-error");
    const phoneError = document.getElementById("phone-error");
    const emailError = document.getElementById("email-error");
    const successMessage = document.getElementById("success-message");

    let isValid = true;

    // Reset previous error messages
    nameError.textContent = "";
    phoneError.textContent = "";
    emailError.textContent = "";
    successMessage.textContent = "";

    // Name validation
    if (name.value.trim().length < 2) {
      nameError.textContent = "Please enter at least 2 characters.";
      isValid = false;
    }

    // Phone validation (digits only, 10 characters)
    const phonePattern = /^\d{10}$/;
    if (!phonePattern.test(phone.value.trim())) {
      phoneError.textContent = "Enter a valid phone number (10 digits).";
      isValid = false;
    }

    // Email validation
    const emailInput = email.value.trim().toLowerCase();
    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

    console.log("Checking email:", JSON.stringify(emailInput));

    if (!emailPattern.test(emailInput)) {
      emailError.textContent = "Enter a valid email address.";
      isValid = false;
    }

    if (isValid) {
      
            toastr.success('Message sent successfully!', 'Success');
    

      e.target.reset();
    }
  });
