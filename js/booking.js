// FILE 17: booking.js - JavaScript for Booking page

document.addEventListener('DOMContentLoaded', function() {
    // Booking form step navigation
    const formSteps = document.querySelectorAll('.form-step');
    const nextBtns = document.querySelectorAll('.btn-next');
    const prevBtns = document.querySelectorAll('.btn-prev');
    const processSteps = document.querySelectorAll('.process-step');
    
    let currentStep = 1;
    
    // Initialize form
    updateFormSteps();
    updateProcessSteps();
    updateBookingSummary();
    
    // Next button functionality
    nextBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const nextStep = parseInt(this.getAttribute('data-next'));
            
            // Validate current step before proceeding
            if (validateStep(currentStep)) {
                currentStep = nextStep;
                updateFormSteps();
                updateProcessSteps();
                updateBookingSummary();
                
                // Scroll to top of form
                document.querySelector('.booking-form-container').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Previous button functionality
    prevBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const prevStep = parseInt(this.getAttribute('data-prev'));
            currentStep = prevStep;
            updateFormSteps();
            updateProcessSteps();
            updateBookingSummary();
        });
    });
    
    function updateFormSteps() {
        formSteps.forEach(step => {
            step.classList.remove('active');
            if (parseInt(step.id.replace('step', '')) === currentStep) {
                step.classList.add('active');
            }
        });
    }
    
    function updateProcessSteps() {
        processSteps.forEach(step => {
            step.classList.remove('active');
            if (parseInt(step.getAttribute('data-step')) === currentStep) {
                step.classList.add('active');
            } else if (parseInt(step.getAttribute('data-step')) < currentStep) {
                step.classList.add('completed');
            } else {
                step.classList.remove('completed');
            }
        });
    }
    
    function validateStep(step) {
        let isValid = true;
        
        switch(step) {
            case 1:
                // Validate dates and guests
                const checkin = document.getElementById('checkin').value;
                const checkout = document.getElementById('checkout').value;
                
                if (!checkin || !checkout) {
                    alert('Please select both check-in and check-out dates.');
                    isValid = false;
                } else {
                    const checkinDate = new Date(checkin);
                    const checkoutDate = new Date(checkout);
                    
                    if (checkinDate >= checkoutDate) {
                        alert('Check-out date must be after check-in date.');
                        isValid = false;
                    }
                    
                    // Check if check-in is at least tomorrow
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    
                    if (checkinDate <= today) {
                        alert('Check-in date must be in the future.');
                        isValid = false;
                    }
                }
                break;
                
            case 2:
                // Validate room selection
                const selectedRoom = document.querySelector('.room-option.selected');
                if (!selectedRoom) {
                    alert('Please select a room type.');
                    isValid = false;
                }
                break;
                
            case 3:
                // Validate guest information
                const firstName = document.getElementById('firstName').value;
                const lastName = document.getElementById('lastName').value;
                const email = document.getElementById('email').value;
                const phone = document.getElementById('phone').value;
                const country = document.getElementById('country').value;
                
                if (!firstName || !lastName || !email || !phone || !country) {
                    alert('Please fill in all required fields.');
                    isValid = false;
                } else if (!isValidEmail(email)) {
                    alert('Please enter a valid email address.');
                    isValid = false;
                } else if (!isValidPhone(phone)) {
                    alert('Please enter a valid phone number.');
                    isValid = false;
                }
                break;
        }
        
        return isValid;
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function isValidPhone(phone) {
        // Simple phone validation - at least 8 digits
        const phoneRegex = /\d{8,}/;
        return phoneRegex.test(phone.replace(/\D/g, ''));
    }
    
    // Date input handling
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    // Set minimum dates
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    if (checkinInput) {
        checkinInput.min = tomorrowStr;
        checkinInput.value = tomorrowStr;
        
        checkinInput.addEventListener('change', function() {
            // Set checkout minimum to day after checkin
            const checkinDate = new Date(this.value);
            const minCheckout = new Date(checkinDate);
            minCheckout.setDate(minCheckout.getDate() + 1);
            checkoutInput.min = minCheckout.toISOString().split('T')[0];
            
            // If current checkout is before new minimum, update it
            const checkoutDate = new Date(checkoutInput.value);
            if (checkoutDate <= checkinDate) {
                checkoutInput.value = minCheckout.toISOString().split('T')[0];
            }
            
            updateBookingSummary();
        });
    }
    
    if (checkoutInput) {
        const initialCheckout = new Date();
        initialCheckout.setDate(initialCheckout.getDate() + 3);
        checkoutInput.value = initialCheckout.toISOString().split('T')[0];
        checkoutInput.min = tomorrowStr;
        
        checkoutInput.addEventListener('change', updateBookingSummary);
    }
    
    // Guest counter functionality
    const adultPlusBtn = document.querySelector('.counter-btn.plus[data-type="adults"]');
    const adultMinusBtn = document.querySelector('.counter-btn.minus[data-type="adults"]');
    const childPlusBtn = document.querySelector('.counter-btn.plus[data-type="children"]');
    const childMinusBtn = document.querySelector('.counter-btn.minus[data-type="children"]');
    const adultsCount = document.getElementById('adultsCount');
    const childrenCount = document.getElementById('childrenCount');
    const adultsInput = document.getElementById('adults');
    const childrenInput = document.getElementById('children');
    const childrenAges = document.getElementById('childrenAges');
    const ageInputs = document.getElementById('ageInputs');
    
    let adultCount = 2;
    let childCount = 0;
    
    // Update children age inputs when child count changes
    function updateChildrenAges() {
        ageInputs.innerHTML = '';
        
        for (let i = 0; i < childCount; i++) {
            const ageInput = document.createElement('div');
            ageInput.className = 'age-input';
            ageInput.innerHTML = `
                <label>Child ${i + 1} Age:</label>
                <select name="childAge${i + 1}" class="child-age">
                    <option value="0">Under 1</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                    <option value="11">11</option>
                    <option value="12">12</option>
                    <option value="13">13</option>
                    <option value="14">14</option>
                    <option value="15">15</option>
                    <option value="16">16</option>
                    <option value="17">17</option>
                </select>
            `;
            ageInputs.appendChild(ageInput);
        }
    }
    
    // Adult counter
    if (adultPlusBtn) {
        adultPlusBtn.addEventListener('click', function() {
            if (adultCount < 10) {
                adultCount++;
                adultsCount.textContent = adultCount;
                adultsInput.value = adultCount;
                updateBookingSummary();
            }
        });
    }
    
    if (adultMinusBtn) {
        adultMinusBtn.addEventListener('click', function() {
            if (adultCount > 1) {
                adultCount--;
                adultsCount.textContent = adultCount;
                adultsInput.value = adultCount;
                updateBookingSummary();
            }
        });
    }
    
    // Child counter
    if (childPlusBtn) {
        childPlusBtn.addEventListener('click', function() {
            if (childCount < 5) {
                childCount++;
                childrenCount.textContent = childCount;
                childrenInput.value = childCount;
                
                if (childCount > 0) {
                    childrenAges.style.display = 'block';
                }
                
                updateChildrenAges();
                updateBookingSummary();
            }
        });
    }
    
    if (childMinusBtn) {
        childMinusBtn.addEventListener('click', function() {
            if (childCount > 0) {
                childCount--;
                childrenCount.textContent = childCount;
                childrenInput.value = childCount;
                
                if (childCount === 0) {
                    childrenAges.style.display = 'none';
                }
                
                updateChildrenAges();
                updateBookingSummary();
            }
        });
    }
    
    // Room selection
    const roomOptions = document.querySelectorAll('.room-option');
    const selectRoomBtns = document.querySelectorAll('.select-room-btn');
    
    roomOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            // Don't select if clicking on the select button
            if (e.target.classList.contains('select-room-btn') || 
                e.target.parentElement.classList.contains('select-room-btn')) {
                return;
            }
            
            selectRoom(this.getAttribute('data-room'));
        });
    });
    
    selectRoomBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const roomOption = this.closest('.room-option');
            selectRoom(roomOption.getAttribute('data-room'));
        });
    });
    
    function selectRoom(roomType) {
        // Remove selected class from all rooms
        roomOptions.forEach(option => {
            option.classList.remove('selected');
            const selectBtn = option.querySelector('.select-room-btn');
            selectBtn.textContent = 'Select Room';
        });
        
        // Add selected class to chosen room
        const selectedRoom = document.querySelector(`.room-option[data-room="${roomType}"]`);
        selectedRoom.classList.add('selected');
        const selectBtn = selectedRoom.querySelector('.select-room-btn');
        selectBtn.textContent = 'Selected ✓';
        
        updateBookingSummary();
    }
    
    // Extras selection
    const extraOptions = document.querySelectorAll('.extra-option input[type="checkbox"]');
    extraOptions.forEach(option => {
        option.addEventListener('change', updateBookingSummary);
    });
    
    // Form submission
    const bookingForm = document.getElementById('bookingForm');
    const successModal = document.getElementById('successModal');
    const modalClose = document.getElementById('modalClose');
    const printConfirmation = document.getElementById('printConfirmation');
    const goToHome = document.getElementById('goToHome');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate final step
            const terms = document.getElementById('terms').checked;
            const privacy = document.getElementById('privacy').checked;
            
            if (!terms || !privacy) {
                alert('Please accept the Terms & Conditions and Privacy Policy to continue.');
                return;
            }
            
            // In a real implementation, this would submit to a server
            // For demo, we'll show the success modal
            
            // Update confirmation details
            document.getElementById('confirmationName').textContent = 
                `${document.getElementById('firstName').value} ${document.getElementById('lastName').value}`;
            document.getElementById('confirmationCheckin').textContent = 
                formatDate(document.getElementById('checkin').value);
            document.getElementById('confirmationTotal').textContent = 
                document.getElementById('summaryTotal').textContent;
            document.getElementById('confirmationEmail').textContent = 
                document.getElementById('email').value;
            
            // Show success modal
            successModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close success modal
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            successModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    successModal.addEventListener('click', function(e) {
        if (e.target === this) {
            successModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Print confirmation
    if (printConfirmation) {
        printConfirmation.addEventListener('click', function() {
            window.print();
        });
    }
    
    // Go to home
    if (goToHome) {
        goToHome.addEventListener('click', function() {
            window.location.href = 'index2.html';
        });
    }
    
    // Live chat button
    const helpBtn = document.querySelector('.help-btn');
    if (helpBtn) {
        helpBtn.addEventListener('click', function() {
            alert('In a real implementation, this would open a live chat window.');
        });
    }
    
    // Update booking summary function
    function updateBookingSummary() {
        // Get dates
        const checkin = document.getElementById('checkin').value;
        const checkout = document.getElementById('checkout').value;
        
        // Calculate nights
        let nights = 0;
        if (checkin && checkout) {
            const checkinDate = new Date(checkin);
            const checkoutDate = new Date(checkout);
            nights = Math.round((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
        }
        
        // Get guests
        const guests = adultCount + childCount;
        
        // Get selected room and price
        const selectedRoom = document.querySelector('.room-option.selected');
        let roomType = 'Not Selected';
        let roomPrice = 0;
        
        if (selectedRoom) {
            roomType = selectedRoom.querySelector('h4').textContent;
            const priceText = selectedRoom.querySelector('.price').textContent;
            roomPrice = parseFloat(priceText.replace('R ', '').replace(',', ''));
        }
        
        // Calculate extras
        let extrasTotal = 0;
        const selectedExtras = [];
        
        extraOptions.forEach(option => {
            if (option.checked) {
                const extraLabel = option.closest('label');
                const extraTitle = extraLabel.querySelector('.extra-title').textContent;
                const extraPriceText = extraLabel.querySelector('.extra-price').textContent;
                const extraPrice = parseFloat(extraPriceText.match(/[\d.]+/)[0]);
                
                selectedExtras.push({
                    title: extraTitle,
                    price: extraPrice
                });
                
                // Calculate breakfast price per person
                if (option.id === 'breakfast') {
                    extrasTotal += extraPrice * (adultCount + childCount) * nights;
                } else {
                    extrasTotal += extraPrice;
                }
            }
        });
        
        // Calculate totals
        const roomTotal = roomPrice * nights;
        const subtotal = roomTotal + extrasTotal;
        const tax = subtotal * 0.15; // 15% VAT
        const total = subtotal + tax;
        
        // Update sidebar summary
        if (document.getElementById('sidebarCheckin')) {
            document.getElementById('sidebarCheckin').textContent = checkin ? formatDate(checkin) : '-';
            document.getElementById('sidebarCheckout').textContent = checkout ? formatDate(checkout) : '-';
            document.getElementById('sidebarNights').textContent = nights > 0 ? `${nights} night${nights !== 1 ? 's' : ''}` : '-';
            document.getElementById('sidebarGuests').textContent = guests > 0 ? `${guests} guest${guests !== 1 ? 's' : ''}` : '-';
            document.getElementById('sidebarRoom').textContent = roomType;
            document.getElementById('sidebarTotal').textContent = total > 0 ? `R ${total.toLocaleString('en-ZA', {minimumFractionDigits: 2, maximumFractionDigits: 2})}` : 'R 0';
        }
        
        // Update final summary in step 4
        if (document.getElementById('summaryCheckin')) {
            document.getElementById('summaryCheckin').textContent = checkin ? formatDate(checkin) : '-';
            document.getElementById('summaryCheckout').textContent = checkout ? formatDate(checkout) : '-';
            document.getElementById('summaryNights').textContent = nights > 0 ? `${nights} night${nights !== 1 ? 's' : ''}` : '-';
            document.getElementById('summaryGuests').textContent = guests > 0 ? `${guests} guest${guests !== 1 ? 's' : ''}` : '-';
            document.getElementById('summaryRoom').textContent = roomType;
            document.getElementById('summaryRoomPrice').textContent = roomTotal > 0 ? `R ${roomTotal.toLocaleString('en-ZA', {minimumFractionDigits: 2, maximumFractionDigits: 2})}` : 'R 0';
            
            // Update extras
            const summaryExtras = document.getElementById('summaryExtras');
            summaryExtras.innerHTML = '';
            
            if (selectedExtras.length > 0) {
                selectedExtras.forEach(extra => {
                    const extraItem = document.createElement('div');
                    extraItem.className = 'summary-item';
                    extraItem.innerHTML = `
                        <span>${extra.title}</span>
                        <span>R ${extra.price.toLocaleString('en-ZA', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    `;
                    summaryExtras.appendChild(extraItem);
                });
            } else {
                summaryExtras.innerHTML = '<div class="summary-item"><span>No extras selected</span></div>';
            }
            
            // Update totals
            document.getElementById('summarySubtotal').textContent = `R ${subtotal.toLocaleString('en-ZA', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
            document.getElementById('summaryTax').textContent = `R ${tax.toLocaleString('en-ZA', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
            document.getElementById('summaryTotal').textContent = `R ${total.toLocaleString('en-ZA', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        }
    }
    
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-ZA', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
    
    // Initialize children ages if any
    updateChildrenAges();
});