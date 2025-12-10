 document.addEventListener('DOMContentLoaded', function () {
        const form = document.getElementById('appointmentForm');
        const confirmation = document.getElementById('confirmation');
        const appointmentDetails = document.getElementById('appointmentDetails');
        const reviewDetails = document.getElementById('reviewDetails');

        // minimum date to tomorrow
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        document.getElementById('date').min = tomorrow.toISOString().split('T')[0];

      
        const formData = {
            name: '',
            email: '',
            phone: '',
            service: '',
            doctor: '',
            date: '',
            time: '',
            notes: ''
        };

        // Next and previous step navigation
        window.nextStep = function (currentStep) {
            if (currentStep === 1) {
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const phone = document.getElementById('phone').value;

                if (!name || !email || !phone) {
                    alert('Please fill in all required fields');
                    return;
                }

                formData.name = name;
                formData.email = email;
                formData.phone = phone;
            } else if (currentStep === 2) {
                const service = document.getElementById('service').value;
                const doctor = document.querySelector('input[name="doctor"]:checked');
                const date = document.getElementById('date').value;
                const time = document.getElementById('time').value;

                if (!service || !doctor || !date || !time) {
                    alert('Please fill in all required fields');
                    return;
                }

                formData.service = service;
                formData.doctor = doctor.value;
                formData.date = date;
                formData.time = time;
                formData.notes = document.getElementById('notes').value;

                updateReviewSection();
            }

            document.getElementById(`step${currentStep}`).classList.remove('active');
            document.getElementById(`step${currentStep + 1}`).classList.add('active');
            document.getElementById(`step${currentStep}-indicator`).classList.remove('active');
            document.getElementById(`step${currentStep + 1}-indicator`).classList.add('active');

            window.scrollTo({
                top: document.querySelector('.booking-container').offsetTop - 20,
                behavior: 'smooth'
            });
        };

        window.prevStep = function (currentStep) {
            document.getElementById(`step${currentStep}`).classList.remove('active');
            document.getElementById(`step${currentStep - 1}`).classList.add('active');
            document.getElementById(`step${currentStep}-indicator`).classList.remove('active');
            document.getElementById(`step${currentStep - 1}-indicator`).classList.add('active');

            window.scrollTo({
                top: document.querySelector('.booking-container').offsetTop - 20,
                behavior: 'smooth'
            });
        };

        function updateReviewSection() {
            const serviceText = document.getElementById('service').options[document.getElementById('service').selectedIndex].text;
            const doctorCard = document.querySelector('.doctor-card.selected');
            const doctorName = doctorCard ? doctorCard.querySelector('h4').textContent : '';
            const doctorSpecialty = doctorCard ? doctorCard.querySelector('p').textContent : '';
            const date = new Date(formData.date);
            const formattedDate = date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

            reviewDetails.innerHTML = `
                <p><strong>Name:</strong> ${formData.name}</p>
                <p><strong>Email:</strong> ${formData.email}</p>
                <p><strong>Phone:</strong> ${formData.phone}</p>
                <p><strong>Service:</strong> ${serviceText}</p>
                <p><strong>Doctor:</strong> ${doctorName} (${doctorSpecialty})</p>
                <p><strong>Date:</strong> ${formattedDate}</p>
                <p><strong>Time:</strong> ${formatTime(formData.time)}</p>
                ${formData.notes ? `<p><strong>Notes:</strong> ${formData.notes}</p>` : ''}
            `;
        }

        function formatTime(time) {
            const [hours, minutes] = time.split(':');
            const hour = parseInt(hours);
            const ampm = hour >= 12 ? 'PM' : 'AM';
            const hour12 = hour % 12 || 12;
            return `${hour12}:${minutes} ${ampm}`;
        }

        window.selectDoctor = function (element, value) {
            document.querySelectorAll('.doctor-card').forEach(card => card.classList.remove('selected'));
            element.classList.add('selected');
            document.querySelector(`input[name="doctor"][value="${value}"]`).checked = true;
        };

        window.selectTimeSlot = function (element, time) {
            if (element.classList.contains('unavailable')) return;

            document.querySelectorAll('.time-slot').forEach(slot => slot.classList.remove('selected'));
            element.classList.add('selected');
            document.getElementById('time').value = time;
        };

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            if (!document.getElementById('terms').checked) {
                alert('Please agree to the terms and conditions');
                return;
            }

            
            form.style.display = 'none';
            confirmation.style.display = 'block';
            appointmentDetails.innerHTML = reviewDetails.innerHTML;

            window.scrollTo({
                top: confirmation.offsetTop - 20,
                behavior: 'smooth'
            });
        });

        // Simple form validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function () {
                this.style.borderColor = this.value || !this.required ? '#e0e0e0' : 'var(--secondary)';
            });
        });
    });
