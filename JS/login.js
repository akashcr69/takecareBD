  document.addEventListener('DOMContentLoaded', function() {
            // Tab switching
            const tabs = document.querySelectorAll('.auth-tab');
            const forms = document.querySelectorAll('.form-content');
            
            tabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    // Remove active class from all tabs and forms
                    tabs.forEach(t => t.classList.remove('active'));
                    forms.forEach(f => f.classList.remove('active'));
                    
                    
                    this.classList.add('active');
                    const tabId = this.getAttribute('data-tab');
                    document.getElementById(`${tabId}-form`).classList.add('active');
                });
            });
            
            
            document.getElementById('switch-to-register').addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector('.auth-tab[data-tab="register"]').click();
            });
            
            document.getElementById('switch-to-login').addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector('.auth-tab[data-tab="login"]').click();
            });
            
            // Admin credentials (hidden from users)
            const ADMIN_CREDENTIALS = {
                username: 'admin',
                password: 'admin'
            };
            
            
            let registeredUsers = [];
            
            
            if (localStorage.getItem('registeredUsers')) {
                registeredUsers = JSON.parse(localStorage.getItem('registeredUsers'));
            }
            
            // Login form submission
            document.getElementById('loginForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                const username = document.getElementById('login-username').value;
                const password = document.getElementById('login-password').value;
                const errorElement = document.getElementById('login-error');
                
                
                errorElement.style.display = 'none';
                
                // Check for admin login (hidden feature)
                if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
                    
                    if (document.getElementById('remember-me').checked) {
                        localStorage.setItem('rememberedUser', JSON.stringify({ username }));
                    }
                    window.location.href = 'index.html';
                    return;
                }
                
                // Validate regular user login
                const user = registeredUsers.find(u => u.username === username && u.password === password);
                
                if (user) {
                    // Successful login
                    if (document.getElementById('remember-me').checked) {
                        localStorage.setItem('rememberedUser', JSON.stringify({ username }));
                    }
                    window.location.href = 'index.html';
                } else {
                    errorElement.textContent = 'Invalid username or password';
                    errorElement.style.display = 'block';
                }
            });
            
            // Registration form submission
            document.getElementById('registerForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                const username = document.getElementById('register-username').value;
                const email = document.getElementById('register-email').value;
                const password = document.getElementById('register-password').value;
                const confirmPassword = document.getElementById('register-confirm').value;
                const errorElement = document.getElementById('register-error');
                
             
                errorElement.style.display = 'none';
                
                //  passwords match
                if (password !== confirmPassword) {
                    errorElement.textContent = 'Passwords do not match';
                    errorElement.style.display = 'block';
                    return;
                }
                
                //  username already ase
                if (registeredUsers.some(u => u.username === username)) {
                    errorElement.textContent = 'Username already exists';
                    errorElement.style.display = 'block';
                    return;
                }
                
                // email already ase
                if (registeredUsers.some(u => u.email === email)) {
                    errorElement.textContent = 'Email already registered';
                    errorElement.style.display = 'block';
                    return;
                }
                
             
                registeredUsers.push({
                    username,
                    email,
                    password
                });
                
                // Save localStorage
                localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
                
                // Show success message and switch to login
                alert('Registration successful! Please login with your new credentials.');
                document.querySelector('.auth-tab[data-tab="login"]').click();
                
                // Clear form
                document.getElementById('registerForm').reset();
            });
            
            // Forgot pass
            document.getElementById('forgot-password').addEventListener('click', function(e) {
                e.preventDefault();
                const email = prompt('Please enter your email address to reset your password:');
                if (email) {
                    const user = registeredUsers.find(u => u.email === email);
                    if (user) {
                        alert(`Password reset link has been sent to ${email} (simulated)`);
                    } else {
                        alert('No account found with that email address');
                    }
                }
            });
            
            
            window.socialLogin = function(provider) {
                alert(`Sign in with ${provider} would be implemented here.\nIn a real app, this would redirect to ${provider} OAuth.`);
              
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            };
            
            // C for remembered user
            const rememberedUser = localStorage.getItem('rememberedUser');
            if (rememberedUser) {
                const user = JSON.parse(rememberedUser);
                document.getElementById('login-username').value = user.username;
                document.getElementById('remember-me').checked = true;
            }
        });