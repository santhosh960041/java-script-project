const overlay = document.getElementById('overlay');
const bookingForm = document.getElementById('bookingForm');
const b = document.getElementById("hero");

// Open form & overlay
document.querySelectorAll(".booknow").forEach(button => {
  button.addEventListener("click", () => {
    bookingForm.style.display = "block";
    overlay.style.display = "block";
    b.style.display = "none";
    document.body.style.overflow = "hidden"; // prevent background scroll
  });
});

// Close form on clicking "Close" button
document.getElementById("closeForm").addEventListener("click", () => {
  bookingForm.style.display = "none";    // ✅ Corrected
  overlay.style.display = "none";        // ✅ Corrected
  b.style.display = "block";             // ✅ Show hero section again
  document.body.style.overflow = "auto"; // ✅ Restore scroll
});

// Close form when clicking outside the form (on overlay)
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) {
    const fullName = document.getElementById("Fullname").value.trim();
    const email = document.getElementById("email-n").value.trim();
    const phone = document.getElementById("phone-num").value.trim();
    const travelDates = document.getElementById("travelDates").value.trim();
    const numTravelers = document.getElementById("numTravelers").value.trim();

    const formHasData =
      fullName !== "" ||
      email !== "" ||
      phone !== "" ||
      travelDates !== "" ||
      numTravelers !== "";

    if (!formHasData) {
      bookingForm.style.display = 'none';
      overlay.style.display = 'none';
      b.style.display = "block";
      document.body.style.overflow = 'auto';
    } else {
      alert("You have unsaved data in the form.");
    }
  }
});

// Form validation and submission
document.getElementById("confirmBooking").addEventListener("click", function (event) {
  event.preventDefault();

  const fullName = document.getElementById("Fullname").value.trim();
  const email = document.getElementById("email-n").value.trim();
  const phone = document.getElementById("phone-num").value.trim();
  const travelDates = document.getElementById("travelDates").value.trim();
  const numTravelers = document.getElementById("numTravelers").value.trim();
  const travellocation = document.getElementById("travellocation").value.trim();

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const dateError = document.getElementById("dateError");
  const travelerError = document.getElementById("travelerError");
   const locationError = document.getElementById("locationError");

  // Clear old error messages
  nameError.textContent = "";
  emailError.textContent = "";
  phoneError.textContent = "";
  dateError.textContent = "";
  travelerError.textContent = "";
  locationError.textContent = "";

  let valid = true;

  if (fullName === "") {
    nameError.textContent = "Full name is required.";
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    emailError.textContent = "Email is required.";
    valid = false;
  } else if (!emailPattern.test(email)) {
    emailError.textContent = "Invalid email format.";
    valid = false;
  }

  const phonePattern = /^[0-9()+\s-]+$/;
  if (phone === "") {
    phoneError.textContent = "Phone number is required.";
    valid = false;
  } else if (!phonePattern.test(phone)) {
    phoneError.textContent = "Invalid phone number.";
    valid = false;
  }

  if (travelDates === "") {
    dateError.textContent = "Travel dates are required.";
    valid = false;
  }

  if (numTravelers === "" || parseInt(numTravelers) < 1) {
    travelerError.textContent = "Enter at least 1 traveler.";
    valid = false;
  }
  if(travellocation ===""){
    locationError.textContent="Enter the location";
    valid=false;
  }
  
 if (valid) {
  const bookingData = {
    fullName,
    email,
    phone,
    travelDates,
    numTravelers,
    travellocation
  };

  // Get existing bookings from localStorage
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

  // Add new booking
  bookings.push(bookingData);

  // Save back to localStorage
  localStorage.setItem("bookings", JSON.stringify(bookings));

  // Show success message and reset form
  toastr.success('Message saved locally!', 'Success');
  document.getElementById("bookingFormElement").reset();

  setTimeout(() => {
    window.location.replace("index.html");
  }, 1000);
  console.log(bookings)
}
});
