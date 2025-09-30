// PrinterHub - Professional Printer Support Website
// Essential JavaScript functionality

class PrinterHub {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeFormValidation();
    }

    setupEventListeners() {
        // Setup modal events
        const setupButton = document.getElementById('setupButton');
        if (setupButton) {
            setupButton.addEventListener('click', () => {
                this.openSetupModal();
            });
        }

        document.querySelectorAll('.setup-brand-btn, .setup-service-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.openSetupModal();
            });
        });

        const searchPrinterBtn = document.getElementById('searchPrinterBtn');
        if (searchPrinterBtn) {
            searchPrinterBtn.addEventListener('click', () => {
                this.openSetupModal();
            });
        }

        const closeSetupModal = document.getElementById('closeSetupModal');
        if (closeSetupModal) {
            closeSetupModal.addEventListener('click', () => {
                this.closeSetupModal();
            });
        }

        const cancelSetup = document.getElementById('cancelSetup');
        if (cancelSetup) {
            cancelSetup.addEventListener('click', () => {
                this.closeSetupModal();
            });
        }

        const setupFormData = document.getElementById('setupFormData');
        if (setupFormData) {
            setupFormData.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSetupForm();
            });
        }

        const retryInstallation = document.getElementById('retryInstallation');
        if (retryInstallation) {
            retryInstallation.addEventListener('click', () => {
                this.retryInstallation();
            });
        }

        const contactSupport = document.getElementById('contactSupport');
        if (contactSupport) {
            contactSupport.addEventListener('click', () => {
                this.contactSupportAfterError();
            });
        }

        const closeErrorModal = document.getElementById('closeErrorModal');
        if (closeErrorModal) {
            closeErrorModal.addEventListener('click', () => {
                this.closeSetupModal();
            });
        }
    }

    initializeFormValidation() {
        const setupForm = document.getElementById('setupFormData');

        // Initialize setup form validation if it exists
        if (setupForm) {
            const inputs = setupForm.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });

                input.addEventListener('input', () => {
                    this.clearFieldError(input);
                });
            });
        }
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';

        switch (fieldName) {
            case 'name':
                if (value.length < 2) {
                    isValid = false;
                    errorMessage = 'Name must be at least 2 characters long';
                }
                break;
            // Email and phone validation removed for international compatibility
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        } else {
            this.clearFieldError(field);
        }

        return isValid;
    }

    showFieldError(field, message) {
        this.clearFieldError(field);
        field.classList.add('border-red-500');

        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error text-red-500 text-sm mt-1';
        errorDiv.textContent = message;

        field.parentNode.appendChild(errorDiv);
    }

    clearFieldError(field) {
        field.classList.remove('border-red-500');
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }


    // Setup Modal Methods
    openSetupModal() {
        console.log('Setup Modal Opened:', {
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href
        });

        document.getElementById('setupModal').classList.remove('hidden');
        document.getElementById('setupForm').classList.remove('hidden');
        document.getElementById('installationProgress').classList.add('hidden');
        document.getElementById('installationError').classList.add('hidden');

        // Reset form
        document.getElementById('setupFormData').reset();

        // Add animation
        const modal = document.getElementById('setupModal');
        modal.style.opacity = '0';
        modal.style.transform = 'scale(0.9)';

        setTimeout(() => {
            modal.style.opacity = '1';
            modal.style.transform = 'scale(1)';
            modal.style.transition = 'all 0.3s ease';
        }, 10);
    }

    closeSetupModal() {
        const modal = document.getElementById('setupModal');
        modal.style.opacity = '0';
        modal.style.transform = 'scale(0.9)';

        setTimeout(() => {
            modal.classList.add('hidden');
            modal.style.opacity = '1';
            modal.style.transform = 'scale(1)';
        }, 300);
    }

    handleSetupForm() {
        const form = document.getElementById('setupFormData');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Validate required fields (email and phone required but no format validation for international compatibility)
        const requiredFields = ['name', 'email', 'phone', 'model'];
        let isValid = true;

        requiredFields.forEach(field => {
            if (!data[field] || data[field].trim() === '') {
                isValid = false;
                this.showFieldError(document.getElementById(`setup${field.charAt(0).toUpperCase() + field.slice(1)}`), `${field.charAt(0).toUpperCase() + field.slice(1)} is required`);
            }
        });

        if (!data.agreement) {
            isValid = false;
            alert('Please agree to be contacted by our support team');
        }

        if (!isValid) {
            return;
        }

        // Store user data
        this.setupUserData = data;

        // Console log all form data
        console.log('Form Data Submitted:', {
            name: data.name,
            email: data.email,
            phone: data.phone,
            model: data.model,
            brand: data.brand,
            agreement: data.agreement,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent
        });

        // Show success message
        console.log('Information submitted successfully! Starting installation process...');

        // Start fake installation
        setTimeout(() => {
            this.startFakeInstallation();
        }, 1500);
    }

    startFakeInstallation() {
        console.log('Installation Process Started:', {
            timestamp: new Date().toISOString(),
            userData: this.setupUserData
        });

        // Hide form and show progress
        document.getElementById('setupForm').classList.add('hidden');
        document.getElementById('installationProgress').classList.remove('hidden');

        // Reset progress
        this.updateProgress(0);
        this.resetInstallationSteps();

        // Start installation process
        this.simulateInstallation();
    }

    simulateInstallation() {
        const steps = [
            { progress: 20, step: 0, message: 'Initializing setup environment...', log: 'Starting printer setup process' },
            { progress: 40, step: 1, message: 'Downloading latest drivers...', log: 'Downloading drivers from manufacturer server' },
            { progress: 60, step: 2, message: 'Configuring printer settings...', log: 'Setting up printer preferences and options' },
            { progress: 80, step: 3, message: 'Configuring network settings...', log: 'Setting up wireless connection' },
            { progress: 100, step: 4, message: 'Finalizing installation...', log: 'Completing setup process' }
        ];

        let currentStep = 0;

        const processStep = () => {
            if (currentStep < steps.length) {
                const stepData = steps[currentStep];

                // Update progress
                this.updateProgress(stepData.progress);

                // Update step
                this.updateInstallationStep(stepData.step, stepData.message);

                // Add to log
                this.addToLog(stepData.log);

                currentStep++;

                // Check if we should show error at 80%
                if (stepData.progress === 80) {
                    setTimeout(() => {
                        this.showInstallationError();
                    }, 2000);
                    return;
                }

                // Continue to next step
                setTimeout(processStep, 1500 + Math.random() * 1000);
            }
        };

        processStep();
    }

    updateProgress(percentage) {
        const progressBar = document.getElementById('progressBar');
        const progressPercentage = document.getElementById('progressPercentage');

        if (progressBar) {
            progressBar.style.width = `${percentage}%`;
        }
        if (progressPercentage) {
            progressPercentage.textContent = `${percentage}%`;
        }
    }

    updateInstallationStep(stepIndex, message) {
        const steps = document.querySelectorAll('.installation-step');
        const step = steps[stepIndex];

        if (step) {
            const icon = step.querySelector('.step-icon');
            const description = step.querySelector('p');

            if (icon && description) {
                // Update icon to loading
                icon.innerHTML = '<i class="fas fa-spinner fa-spin text-primary"></i>';
                icon.className = 'step-icon w-8 h-8 rounded-full bg-primary flex items-center justify-center';

                // Update description
                description.textContent = message;

                // Mark as completed after a delay
                setTimeout(() => {
                    icon.innerHTML = '<i class="fas fa-check text-white"></i>';
                    icon.className = 'step-icon w-8 h-8 rounded-full bg-green-500 flex items-center justify-center';
                    description.textContent = message.replace('...', ' - Completed');
                }, 1000);
            }
        }
    }

    resetInstallationSteps() {
        const steps = document.querySelectorAll('.installation-step');
        steps.forEach((step, index) => {
            const icon = step.querySelector('.step-icon');
            const description = step.querySelector('p');

            if (icon && description) {
                const icons = ['fa-clock', 'fa-download', 'fa-cog', 'fa-wifi', 'fa-check'];
                const descriptions = [
                    'Preparing installation environment...',
                    'Fetching latest printer drivers...',
                    'Setting up printer preferences...',
                    'Setting up wireless connection...',
                    'Completing installation...'
                ];

                icon.innerHTML = `<i class="fas ${icons[index]} text-gray-500"></i>`;
                icon.className = 'step-icon w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center';
                description.textContent = descriptions[index];
            }
        });
    }

    addToLog(message) {
        const logContent = document.getElementById('logContent');
        if (!logContent) {
            console.warn('Log content element not found');
            return;
        }

        const timestamp = new Date().toLocaleTimeString();
        const logEntry = document.createElement('div');
        logEntry.innerHTML = `<span class="text-gray-400">[${timestamp}]</span> ${message}`;
        logContent.appendChild(logEntry);
        logContent.scrollTop = logContent.scrollHeight;
    }

    showInstallationError() {
        console.log('Installation Error Occurred:', {
            timestamp: new Date().toISOString(),
            errorCode: 'INST_ERR_001',
            description: 'Driver compatibility issue detected',
            userData: this.setupUserData,
            progress: 80
        });

        // Hide progress and show error
        const progressElement = document.getElementById('installationProgress');
        const errorElement = document.getElementById('installationError');
        const errorTimeElement = document.getElementById('errorTime');

        if (progressElement) {
            progressElement.classList.add('hidden');
        }
        if (errorElement) {
            errorElement.classList.remove('hidden');
        }
        if (errorTimeElement) {
            errorTimeElement.textContent = new Date().toLocaleString();
        }

    }

    retryInstallation() {
        // Hide error and show progress again
        const errorElement = document.getElementById('installationError');
        const progressElement = document.getElementById('installationProgress');
        const logContentElement = document.getElementById('logContent');

        if (errorElement) {
            errorElement.classList.add('hidden');
        }
        if (progressElement) {
            progressElement.classList.remove('hidden');
        }

        // Reset and restart
        this.updateProgress(0);
        this.resetInstallationSteps();
        if (logContentElement) {
            logContentElement.innerHTML = '';
        }

        // Restart installation
        setTimeout(() => {
            this.simulateInstallation();
        }, 500);
    }

    contactSupportAfterError() {
        // Close setup modal
        this.closeSetupModal();

        // Show support contact message
        setTimeout(() => {
            console.log('Support team will contact you shortly regarding the installation error.');
        }, 500);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PrinterHub();
});