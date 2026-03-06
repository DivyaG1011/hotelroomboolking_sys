// Script for Login and Booking Form Validation
document.addEventListener('DOMContentLoaded', () => {

    // ========================
    // LOGIN FORM VALIDATION
    // ========================
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();

            if (email === "" || password === "") {
                alert("⚠️ Please fill in all login fields.");
                return;
            }

            const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
            if (!email.match(emailPattern)) {
                alert("⚠️ Please enter a valid email address.");
                return;
            }

            alert("✅ Login successful! Redirecting to booking page...");
            window.location.href = "booking.html";
        });
    }

    // ========================
    // BOOKING FORM VALIDATION
    // ========================
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const roomType = document.getElementById('roomType').value;
            const checkIn = document.getElementById('checkIn').value;
            const checkOut = document.getElementById('checkOut').value;

            // Basic empty field validation
            if (!name || !email || !phone || !roomType || !checkIn || !checkOut) {
                alert("⚠️ Please fill in all required fields.");
                return;
            }

            // Email format validation
            const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
            if (!email.match(emailPattern)) {
                alert("⚠️ Please enter a valid email address.");
                return;
            }

            // Phone number validation (10 digits)
            const phonePattern = /^[0-9]{10}$/;
            if (!phone.match(phonePattern)) {
                alert("⚠️ Please enter a valid 10-digit phone number.");
                return;
            }

            // Date validation
            const checkInDate = new Date(checkIn);
            const checkOutDate = new Date(checkOut);

            if (checkOutDate <= checkInDate) {
                alert("⚠️ Check-out date must be after check-in date.");
                return;
            }

            // Store booking data for confirmation page
            const bookingData = {
                name,
                email,
                phone,
                roomType,
                checkIn,
                checkOut
            };

            localStorage.setItem("bookingData", JSON.stringify(bookingData));

            alert("✅ Booking confirmed! Redirecting to confirmation page...");
            window.location.href = "confirmation.html";
        });
    }

});