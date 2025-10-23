document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const successMessage = document.getElementById('success-message');

    form.addEventListener('submit', function (event) {
        event.preventDefault(); // Stop form from its default submission behavior

        let isValid = true;
        
        // Reset error messages
        document.querySelectorAll('.error-message').forEach(error => {
            error.style.display = 'none';
        });

        // Get form inputs
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');

        // Validate Name
        if (nameInput.value.trim() === '') {
            showError('name-error', 'Name is required.');
            isValid = false;
        }

        // Validate Email
        if (emailInput.value.trim() === '') {
            showError('email-error', 'Email is required.');
            isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
            showError('email-error', 'Please enter a valid email address.');
            isValid = false;
        }

        // Validate Subject
        if (subjectInput.value.trim() === '') {
            showError('subject-error', 'Subject is required.');
            isValid = false;
        }

        // Validate Message
        if (messageInput.value.trim() === '') {
            showError('message-error', 'Message is required.');
            isValid = false;
        }

        if (isValid) {
            // Build the mailto link
            const recipient = 'vp8143980@gmail.com'; // <-- Updated email address
            const subject = encodeURIComponent(subjectInput.value.trim());
            const body = encodeURIComponent(
                `Name: ${nameInput.value.trim()}\n` +
                `Email: ${emailInput.value.trim()}\n\n` +
                `${messageInput.value.trim()}`
            );

            const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${body}`;

            // Open the user's default email client
            window.location.href = mailtoLink;

            // Optional: Display a success message on the web page
            form.style.display = 'none';
            successMessage.style.display = 'block';
        }
    });

    function showError(id, message) {
        const errorElement = document.getElementById(id);
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }
});
