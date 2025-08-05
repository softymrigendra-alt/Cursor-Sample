// Password toggle functionality
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleButton = document.querySelector('.password-toggle i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleButton.classList.remove('fa-eye');
        toggleButton.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleButton.classList.remove('fa-eye-slash');
        toggleButton.classList.add('fa-eye');
    }
}

// Form submission handling
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.querySelector('.login-form');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;
        
        // Add loading state to button
        const loginBtn = document.querySelector('.login-btn');
        const originalText = loginBtn.innerHTML;
        loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
        loginBtn.disabled = true;
        
        // Simulate API call (replace with actual authentication logic)
        setTimeout(() => {
            console.log('Login attempt:', { email, password, remember });
            
            // Reset button state
            loginBtn.innerHTML = originalText;
            loginBtn.disabled = false;
            
            // Show success message (replace with actual redirect)
            alert('Login functionality would be implemented here!');
        }, 2000);
    });
    
    // Password strength checker
    const signupPassword = document.getElementById('signupPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    
    if (signupPassword) {
        signupPassword.addEventListener('input', function() {
            checkPasswordStrength(this.value);
        });
    }
    
    if (confirmPassword) {
        confirmPassword.addEventListener('input', function() {
            checkPasswordMatch();
        });
    }
    
    // Forgot password functionality
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    
    forgotPasswordForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('resetEmail').value;
        
        // Add loading state to button
        const resetBtn = document.querySelector('.reset-btn');
        const originalText = resetBtn.innerHTML;
        resetBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        resetBtn.disabled = true;
        
        // Simulate API call for password reset
        setTimeout(() => {
            console.log('Password reset requested for:', email);
            
            // Reset button state
            resetBtn.innerHTML = originalText;
            resetBtn.disabled = false;
            
            // Show success modal
            showSuccessModal(email);
        }, 2000);
    });
    
    // Sign up form handler
    const signupForm = document.getElementById('signupForm');
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPass = document.getElementById('confirmPassword').value;
            const terms = document.getElementById('terms').checked;
            
            // Validation
            if (!validateSignupForm(firstName, lastName, email, password, confirmPass, terms)) {
                return;
            }
            
            // Add loading state to button
            const signupBtn = document.querySelector('.signup-btn');
            const originalText = signupBtn.innerHTML;
            signupBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
            signupBtn.disabled = true;
            
            // Simulate API call for account creation
            setTimeout(() => {
                console.log('Account creation:', { firstName, lastName, email, password, terms });
                
                // Reset button state
                signupBtn.innerHTML = originalText;
                signupBtn.disabled = false;
                
                // Show success modal
                showSignupSuccessModal(firstName, email);
            }, 2000);
        });
    }
    
    // Input focus effects
    const inputs = document.querySelectorAll('.form-group input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
});

// Add some nice hover effects for interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Modal Functions
function openForgotPasswordModal() {
    const modal = document.getElementById('forgotPasswordModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Focus on email input
    setTimeout(() => {
        document.getElementById('resetEmail').focus();
    }, 300);
}

function closeForgotPasswordModal() {
    const modal = document.getElementById('forgotPasswordModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('forgotPasswordForm').reset();
}

function showSuccessModal(email) {
    // Close forgot password modal
    closeForgotPasswordModal();
    
    // Set email in success modal
    document.getElementById('sentEmail').textContent = email;
    
    // Show success modal
    const successModal = document.getElementById('successModal');
    successModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function resendResetEmail() {
    const email = document.getElementById('sentEmail').textContent;
    const resendBtn = document.querySelector('.resend-btn');
    const originalText = resendBtn.innerHTML;
    
    resendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    resendBtn.disabled = true;
    
    // Simulate resend
    setTimeout(() => {
        console.log('Resending password reset email to:', email);
        resendBtn.innerHTML = originalText;
        resendBtn.disabled = false;
        
        // Show success message
        const originalText2 = resendBtn.innerHTML;
        resendBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
        resendBtn.style.background = '#4CAF50';
        resendBtn.style.borderColor = '#4CAF50';
        resendBtn.style.color = 'white';
        
        setTimeout(() => {
            resendBtn.innerHTML = originalText2;
            resendBtn.style.background = '';
            resendBtn.style.borderColor = '';
            resendBtn.style.color = '';
        }, 2000);
    }, 1500);
}

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    const forgotModal = document.getElementById('forgotPasswordModal');
    const successModal = document.getElementById('successModal');
    
    if (e.target === forgotModal) {
        closeForgotPasswordModal();
    }
    
    if (e.target === successModal) {
        closeSuccessModal();
    }
});

// Close modals with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeForgotPasswordModal();
        closeSuccessModal();
        closeSignupModal();
        closeSignupSuccessModal();
    }
});

// Sign Up Modal Functions
function openSignupModal() {
    const modal = document.getElementById('signupModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Focus on first name input
    setTimeout(() => {
        document.getElementById('firstName').focus();
    }, 300);
}

function closeSignupModal() {
    const modal = document.getElementById('signupModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('signupForm').reset();
    
    // Reset password strength
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    if (strengthFill) {
        strengthFill.className = 'strength-fill';
        strengthText.textContent = 'Password strength';
    }
}

function showSignupSuccessModal(firstName, email) {
    // Close signup modal
    closeSignupModal();
    
    // Set user info in success modal
    document.getElementById('userName').textContent = firstName;
    document.getElementById('userEmail').textContent = email;
    
    // Show success modal
    const successModal = document.getElementById('signupSuccessModal');
    successModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeSignupSuccessModal() {
    const modal = document.getElementById('signupSuccessModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Password Toggle Functions
function toggleSignupPassword() {
    const passwordInput = document.getElementById('signupPassword');
    const toggleButton = document.querySelector('#signupPassword + .password-toggle i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleButton.classList.remove('fa-eye');
        toggleButton.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleButton.classList.remove('fa-eye-slash');
        toggleButton.classList.add('fa-eye');
    }
}

function toggleConfirmPassword() {
    const passwordInput = document.getElementById('confirmPassword');
    const toggleButton = document.querySelector('#confirmPassword + .password-toggle i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleButton.classList.remove('fa-eye');
        toggleButton.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleButton.classList.remove('fa-eye-slash');
        toggleButton.classList.add('fa-eye');
    }
}

// Password Strength Checker
function checkPasswordStrength(password) {
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    
    if (!strengthFill || !strengthText) return;
    
    let strength = 0;
    let feedback = '';
    
    // Length check
    if (password.length >= 8) strength += 1;
    if (password.length >= 12) strength += 1;
    
    // Character variety checks
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    
    // Update UI
    strengthFill.className = 'strength-fill';
    
    if (strength <= 2) {
        strengthFill.classList.add('weak');
        feedback = 'Weak';
    } else if (strength <= 3) {
        strengthFill.classList.add('fair');
        feedback = 'Fair';
    } else if (strength <= 4) {
        strengthFill.classList.add('good');
        feedback = 'Good';
    } else {
        strengthFill.classList.add('strong');
        feedback = 'Strong';
    }
    
    strengthText.textContent = feedback;
}

// Password Match Checker
function checkPasswordMatch() {
    const password = document.getElementById('signupPassword').value;
    const confirmPass = document.getElementById('confirmPassword').value;
    const confirmInput = document.getElementById('confirmPassword');
    
    if (confirmPass && password !== confirmPass) {
        confirmInput.style.borderColor = '#ff4757';
    } else {
        confirmInput.style.borderColor = '#e1e5e9';
    }
}

// Form Validation
function validateSignupForm(firstName, lastName, email, password, confirmPass, terms) {
    let isValid = true;
    
    // Name validation
    if (!firstName.trim() || firstName.length < 2) {
        showError('First name must be at least 2 characters long');
        isValid = false;
    }
    
    if (!lastName.trim() || lastName.length < 2) {
        showError('Last name must be at least 2 characters long');
        isValid = false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('Please enter a valid email address');
        isValid = false;
    }
    
    // Password validation
    if (password.length < 8) {
        showError('Password must be at least 8 characters long');
        isValid = false;
    }
    
    if (password !== confirmPass) {
        showError('Passwords do not match');
        isValid = false;
    }
    
    // Terms validation
    if (!terms) {
        showError('Please agree to the Terms of Service and Privacy Policy');
        isValid = false;
    }
    
    return isValid;
}

// Error Display
function showError(message) {
    // Create error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff4757;
        color: white;
        padding: 16px 20px;
        border-radius: 12px;
        box-shadow: 0 10px 20px rgba(255, 71, 87, 0.3);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
    `;
    
    document.body.appendChild(errorDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentElement) {
            errorDiv.remove();
        }
    }, 5000);
}

// Social Login Functions
function handleGoogleLogin() {
    console.log('Google login initiated');
    // Implement Google OAuth here
    showLoadingState('google');
    
    // Simulate OAuth process
    setTimeout(() => {
        console.log('Google login successful');
        hideLoadingState('google');
        // Redirect or show success
        alert('Google login would redirect to dashboard here!');
    }, 2000);
}

function handleFacebookLogin() {
    console.log('Facebook login initiated');
    // Implement Facebook OAuth here
    showLoadingState('facebook');
    
    // Simulate OAuth process
    setTimeout(() => {
        console.log('Facebook login successful');
        hideLoadingState('facebook');
        // Redirect or show success
        alert('Facebook login would redirect to dashboard here!');
    }, 2000);
}

function handleGoogleSignup() {
    console.log('Google signup initiated');
    // Implement Google OAuth for signup
    showLoadingState('google-signup');
    
    // Simulate OAuth process
    setTimeout(() => {
        console.log('Google signup successful');
        hideLoadingState('google-signup');
        // Show success modal with Google data
        showSignupSuccessModal('Google User', 'googleuser@example.com');
    }, 2000);
}

function handleFacebookSignup() {
    console.log('Facebook signup initiated');
    // Implement Facebook OAuth for signup
    showLoadingState('facebook-signup');
    
    // Simulate OAuth process
    setTimeout(() => {
        console.log('Facebook signup successful');
        hideLoadingState('facebook-signup');
        // Show success modal with Facebook data
        showSignupSuccessModal('Facebook User', 'facebookuser@example.com');
    }, 2000);
}

// Loading State Management
function showLoadingState(type) {
    const buttons = {
        'google': document.querySelector('.google-btn'),
        'facebook': document.querySelector('.facebook-btn'),
        'google-signup': document.querySelector('#signupModal .google-btn'),
        'facebook-signup': document.querySelector('#signupModal .facebook-btn')
    };
    
    const button = buttons[type];
    if (button) {
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting...';
        button.disabled = true;
    }
}

function hideLoadingState(type) {
    const buttons = {
        'google': document.querySelector('.google-btn'),
        'facebook': document.querySelector('.facebook-btn'),
        'google-signup': document.querySelector('#signupModal .google-btn'),
        'facebook-signup': document.querySelector('#signupModal .facebook-btn')
    };
    
    const button = buttons[type];
    if (button) {
        if (type.includes('google')) {
            button.innerHTML = '<i class="fab fa-google"></i><span>Google</span>';
        } else {
            button.innerHTML = '<i class="fab fa-facebook-f"></i><span>Facebook</span>';
        }
        button.disabled = false;
    }
}

// Animation for error notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style); 