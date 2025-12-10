
        document.addEventListener('DOMContentLoaded', function () {
            const form = document.getElementById('insuranceForm');
            const confirmation = document.getElementById('confirmation');
            const policyDetails = document.getElementById('policyDetails');
            const familyMembersContainer = document.getElementById('familyMembersContainer');

            // Set default country to Bangladesh
            document.getElementById('country').value = 'BD';

            // Set minimum date for coverage start (tomorrow)
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            document.getElementById('coverageStart').min = tomorrow.toISOString().split('T')[0];

            // Set maximum date of birth (today - 1 year)
            const maxDob = new Date(today);
            maxDob.setFullYear(maxDob.getFullYear() - 1);
            document.getElementById('dob').max = maxDob.toISOString().split('T')[0];

            // Policy selection
            window.selectPolicy = function (element, value) {
                document.querySelectorAll('.policy-card').forEach(card => {
                    card.classList.remove('selected');
                });
                element.classList.add('selected');
                document.querySelector(`input[name="policyType"][value="${value}"]`).checked = true;
            };

            // Add family member
            window.addFamilyMember = function () {
                const memberDiv = document.createElement('div');
                memberDiv.className = 'family-member';

                memberDiv.innerHTML = `
                    <div class="form-group">
                        <label>Relationship</label>
                        <select name="familyRelation[]" required>
                            <option value="">Select</option>
                            <option value="spouse">Spouse</option>
                            <option value="child">Child</option>
                            <option value="parent">Parent</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" name="familyName[]" required>
                    </div>
                    <div class="form-group">
                        <label>Date of Birth</label>
                        <input type="date" name="familyDob[]" required max="${maxDob.toISOString().split('T')[0]}">
                    </div>
                    <button type="button" class="remove-member-btn" onclick="this.parentNode.remove()">
                        <i class="fas fa-times"></i> Remove
                    </button>
                `;

                familyMembersContainer.appendChild(memberDiv);
            };

            // Form submission
            form.addEventListener('submit', function (e) {
                e.preventDefault();




                
                // Validate terms checkbox
                if (!document.getElementById('terms').checked) {
                    alert('Please agree to the terms and conditions');
                    return;
                }

                // Get form values
                const formData = {
                    personalInfo: {
                        fullName: document.getElementById('fullName').value,
                        email: document.getElementById('email').value,
                        phone: document.getElementById('phone').value,
                        nid: document.getElementById('nid').value,
                        dob: document.getElementById('dob').value,
                        gender: document.getElementById('gender').value,
                        maritalStatus: document.getElementById('maritalStatus').value
                    },
                    address: {
                        street: document.getElementById('address').value,
                        city: document.getElementById('city').value,
                        state: document.getElementById('state').value,
                        zip: document.getElementById('zip').value,
                        country: document.getElementById('country').value
                    },
                    policy: {
                        type: document.querySelector('input[name="policyType"]:checked').value,
                        startDate: document.getElementById('coverageStart').value
                    },
                    health: {
                        height: document.getElementById('height').value,
                        weight: document.getElementById('weight').value,
                        bloodType: document.getElementById('bloodType').value,
                        medicalHistory: document.getElementById('medicalHistory').value,
                        medications: document.getElementById('currentMedications').value,
                        allergies: document.getElementById('allergies').value,
                        smoker: document.getElementById('smoker').value,
                        alcohol: document.getElementById('alcohol').value,
                        exercise: document.getElementById('exercise').value
                    },
                    emergencyContact: {
                        name: document.getElementById('emergencyName').value,
                        relationship: document.getElementById('emergencyRelation').value,
                        phone: document.getElementById('emergencyPhone').value
                    },
                    payment: {
                        method: document.getElementById('paymentMethod').value,
                        frequency: document.getElementById('paymentFrequency').value
                    },
                    familyMembers: []
                };

                // Collect family members
                const familyRelations = document.getElementsByName('familyRelation[]');
                const familyNames = document.getElementsByName('familyName[]');
                const familyDobs = document.getElementsByName('familyDob[]');

                for (let i = 0; i < familyRelations.length; i++) {
                    formData.familyMembers.push({
                        relation: familyRelations[i].value,
                        name: familyNames[i].value,
                        dob: familyDobs[i].value
                    });
                }

                // In a real app, you would send this data to your server here
                console.log('Form data:', formData);

                // Hide form and show confirmation
                form.style.display = 'none';
                confirmation.style.display = 'block';

                // Format dates
                const dobDate = new Date(formData.personalInfo.dob);
                const formattedDob = dobDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

                const startDate = new Date(formData.policy.startDate);
                const formattedStart = startDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

                // Get policy details
                let policyName = '';
                let policyPrice = '';

                switch (formData.policy.type) {
                    case 'basic':
                        policyName = 'Basic Health Plan';
                        policyPrice = '৳3,500/month';
                        break;
                    case 'standard':
                        policyName = 'Standard Health Plan';
                        policyPrice = '৳6,000/month';
                        break;
                    case 'premium':
                        policyName = 'Premium Health Plan';
                        policyPrice = '৳9,500/month';
                        break;
                }

                // Display policy details
                policyDetails.innerHTML = `
                    <p><strong>Applicant:</strong> ${formData.personalInfo.fullName}</p>
                    <p><strong>Date of Birth:</strong> ${formattedDob}</p>
                    <p><strong>Health Plan:</strong> ${policyName}</p>
                    <p><strong>Monthly Premium:</strong> ${policyPrice}</p>
                    <p><strong>Coverage Start:</strong> ${formattedStart}</p>
                    <p><strong>Family Members:</strong> ${formData.familyMembers.length}</p>
                    <p><strong>Emergency Contact:</strong> ${formData.emergencyContact.name} (${formData.emergencyContact.relationship})</p>
                `;

                // Scroll to confirmation
                window.scrollTo({
                    top: confirmation.offsetTop - 20,
                    behavior: 'smooth'
                });
            });

            // Simple form validation
            const inputs = form.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', function () {
                    if (!this.value && this.required) {
                        this.style.borderColor = 'var(--secondary)';
                    } else {
                        this.style.borderColor = '#e0e0e0';
                    }
                });
            });
        });