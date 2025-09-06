
document.addEventListener("DOMContentLoaded", function () {
  const bookButtons = document.querySelectorAll(".booknow");  // selects all book buttons
  const form = document.getElementById("bookingForm");
  const closeButton = document.getElementById("closeForm");

  if (bookButtons.length > 0 && form && closeButton) {
    bookButtons.forEach(button => {
      button.addEventListener("click", function () {
        form.style.display = "block";
        form.scrollIntoView({ behavior: "smooth" });
      });
    });

    closeButton.addEventListener("click", function () {
      form.style.display = "none";
    });
  } else {
    console.log("Missing elements in DOM.");
  }
});
submitForm.addEventListener("click", (e) => {
  e.preventDefault();

  // Clear errors and success message
  usernameError.textContent = "";
  emailError.textContent = "";
  phoneError.textContent = "";
  document.getElementById("successMessage").textContent = "";

  let isValid = true;

  if (username.value.trim() === "") {
    usernameError.textContent = "Please enter your username.";
    isValid = false;
  }

  if (email.value.trim() === "") {
    emailError.textContent = "Please enter your email.";
    isValid = false;
  } else if (!/\S+@\S+\.\S+/.test(email.value.trim())) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (phone.value.trim() === "") {
    phoneError.textContent = "Please enter your phone number.";
    isValid = false;
  } else if (!/^\d{10}$/.test(phone.value.trim())) {
    phoneError.textContent = "Please enter a valid 10-digit phone number.";
    isValid = false;
  }

  if (isValid) {
    // Show success message below username
    document.getElementById("successMessage").textContent = `Welcome, ${username.value}! Your booking form was submitted.`;

    // Optionally clear inputs
    username.value = "";
    email.value = "";
    phone.value = "";

    // Optionally hide the form if you want:
    // formContainer.style.display = "none";
  }
});


 document.addEventListener("DOMContentLoaded", function () {
  const signinBtn = document.getElementById("signinBtn");
  const formContainer = document.getElementById("formContainer");
  const closeForm = document.getElementById("closeForm");
  const submitForm = document.getElementById("submitForm");

  signinBtn.addEventListener("click", () => {
    formContainer.style.display = "flex";
  });

  closeForm.addEventListener("click", () => {
    formContainer.style.display = "none";
  });

  submitForm.addEventListener("click", (e) => {
    e.preventDefault();

    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");

    const usernameError = document.getElementById("usernameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");

    // Clear previous errors
    usernameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";

    let isValid = true;

    if (username.value.trim() === "") {
      usernameError.textContent = "Please enter your username.";
      isValid = false;
    }

    if (email.value.trim() === "") {
      emailError.textContent = "Please enter your email.";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email.value.trim())) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    if (phone.value.trim() === "") {
      phoneError.textContent = "Please enter your phone number.";
      isValid = false;
    } else if (!/^\d{10}$/.test(phone.value.trim())) {
      phoneError.textContent = "Please enter a valid 10-digit phone number.";
      isValid = false;
    }

    if (isValid) {
      console.log(`Welcome, ${username.value}! Your booking form was submitted.`);
      formContainer.style.display = "none";
      // Optionally reset the form inputs here
      username.value = "";
      email.value = "";
      phone.value = "";
    }
  });

  // Close the form when clicking outside of it
  document.addEventListener("click", function (e) {
    if (
      formContainer.style.display === "flex" &&
      !formContainer.contains(e.target) &&
      e.target !== signinBtn
    ) {
      formContainer.style.display = "none";
    }
  });
});


<!-- Toastr CSS -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/toastr.js/latest/toastr.min.css" />
    <!-- jQuery -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js"></script>