        function showBookingMessage() {
            // Check if all required fields are filled before showing the message
            const form = document.querySelector('.booking-form');
            if (!form.checkValidity()) {
                // If form is invalid, trigger native browser validation message
                form.reportValidity();
                return; 
            }
            
            // Medical-related content for the popup
            const message = 
                "✅ Appointment Request Sent!\n\n" +
                "Our clinic staff will review your details and contact you within 24 hours to confirm your time slot.\n\n" +
                "For urgent medical needs, please call us directly at 123-456-7890.";
            
            // Display the popup
            alert(message);

            // Optional: If you want the form to actually submit after the alert, 
            // you'd need a more complex setup (e.g., event listener and AJAX). 
            // For a simple alert, this is sufficient.
        }