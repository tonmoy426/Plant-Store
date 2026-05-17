// Display Date & Time (updates every second)
function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    const dateTimeStr = now.toLocaleDateString('en-US', options);
    const element = document.getElementById('dateTime');
    if (element) {
        element.innerHTML = dateTimeStr;
    }
}

// Update every second
setInterval(updateDateTime, 1000);
window.onload = updateDateTime;

// 2. Toggle Collapsible Membership Section
function toggleMembership() {
    const content = document.getElementById('membershipContent');
    if (content) {
        content.classList.toggle('active');
    }
}

//Confirmation Popup on Contact Form Submission
function confirmSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    
    // First confirmation popup
    const confirmation = confirm(
        "Hello " + name + ",\n\n" +
        "Are you sure you want to send this message?\n" +
        "We will contact you at: " + email
    );
    
    if (confirmation) {
        // Success popup
        alert(
            "✅ Thank you, " + name + "!\n\n" +
            "Your message has been sent successfully.\n" +
            "We will get back to you within 24 hours."
        );
        document.getElementById('contactForm').reset();
        return true;
    } else {
        alert("❌ Message submission cancelled.");
        return false;
    }
}