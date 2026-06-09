document.getElementById('applicationForm').addEventListener('submit', function(event) {
    // Intercept standard browser query submission behavior
    event.preventDefault();

    // DOM Target Instantiations
    const formNode = this;
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    const successPanel = document.getElementById('successPanel');

    // Validation Flags
    let isFormValid = true;

    // Helper Utility to Flag Input Failures
    function triggerInvalidState(inputElement, isValid) {
        const structuralGroup = inputElement.parentElement;
        if (!isValid) {
            structuralGroup.classList.add('invalid-input');
            isFormValid = false;
        } else {
            structuralGroup.classList.remove('invalid-input');
        }
    }

    // 1. Full Name Validation: Ensure it is not empty
    const cleanName = nameInput.value.trim();
    triggerInvalidState(nameInput, cleanName.length > 0);

    // 2. Email Address Validation: Apply a structural RFC check regex pattern
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const cleanEmail = emailInput.value.trim();
    triggerInvalidState(emailInput, emailRegex.test(cleanEmail));

    // 3. Phone Number Validation: Look for a clean 10-digit number block
    const phoneRegex = /^\d{10}$/;
    const cleanPhone = phoneInput.value.trim().replace(/[- )(]/g, ''); // Strip common spacing artifacts
    triggerInvalidState(phoneInput, phoneRegex.test(cleanPhone));

    // 4. Message Content Validation: Require a descriptive minimum length 
    const cleanMessage = messageInput.value.trim();
    triggerInvalidState(messageInput, cleanMessage.length >= 20);

    // Final Processing Stage
    if (isFormValid) {
        // Hide standard form elements cleanly
        formNode.style.display = 'none';
        document.querySelector('.form-header').style.display = 'none';
        
        // Render success UI message view 
        successPanel.classList.add('error-active');
    }
});
