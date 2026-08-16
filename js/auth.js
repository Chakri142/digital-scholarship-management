/**
 * DIGITAL SCHOLARSHIP MANAGEMENT SYSTEM (SDG 4)
 * Authentication, Demo Login Switcher, Registration & Password Strength Validator
 */

const DSMS_AUTH = (function () {
  'use strict';

  // Demo Credentials Map
  const DEMO_CREDENTIALS = {
    student: { email: 'student@demo.com', password: 'Student@123', name: 'Aarav Sharma (Student)' },
    institution: { email: 'institution@demo.com', password: 'Institution@123', name: 'Dr. Rameshwar Varma (NIT Delhi)' },
    authority: { email: 'authority@demo.com', password: 'Authority@123', name: 'Pooja Deshmukh, IAS (Ministry)' }
  };

  // Pre-fill demo credentials in Login form
  function fillDemoLogin(role) {
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    const roleSelect = document.getElementById('loginRole');

    if (DEMO_CREDENTIALS[role]) {
      if (emailInput) emailInput.value = DEMO_CREDENTIALS[role].email;
      if (passwordInput) passwordInput.value = DEMO_CREDENTIALS[role].password;
      if (roleSelect) roleSelect.value = role;

      DSMS.showToast(`Selected demo credentials for ${DEMO_CREDENTIALS[role].name}`, 'info', 'Demo Autofill');
    }
  }

  // Handle Login submission
  function handleLogin(event) {
    if (event) event.preventDefault();

    const email = document.getElementById('loginEmail')?.value.trim();
    const password = document.getElementById('loginPassword')?.value;
    const role = document.getElementById('loginRole')?.value;
    const btnSubmit = document.getElementById('loginSubmitBtn');

    if (!email || !password || !role) {
      DSMS.showToast('Please enter your email, password, and select your designated role.', 'warning', 'Missing Fields');
      return false;
    }

    if (btnSubmit) {
      btnSubmit.disabled = true;
      btnSubmit.innerHTML = '<span class="spinner"></span> Authenticating...';
    }

    setTimeout(() => {
      const users = DSMS.getStore('users', []);
      const matchedUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);

      if (matchedUser && matchedUser.password === password) {
        // Save session
        DSMS.setCurrentUser(matchedUser);
        DSMS.showToast(`Welcome back, ${matchedUser.name}!`, 'success', 'Login Successful');

        // Redirect based on role
        setTimeout(() => {
          if (role === 'student') window.location.href = 'student-dashboard.html';
          else if (role === 'institution') window.location.href = 'institution-dashboard.html';
          else if (role === 'authority') window.location.href = 'authority-dashboard.html';
          else window.location.href = 'student-dashboard.html';
        }, 700);
      } else {
        if (btnSubmit) {
          btnSubmit.disabled = false;
          btnSubmit.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In to Portal';
        }
        DSMS.showToast('Invalid credentials or role mismatch. Use one of the Demo Quick-Fill options.', 'danger', 'Authentication Failed');
      }
    }, 600);

    return false;
  }

  // Calculate Password Strength
  function checkPasswordStrength(password) {
    let score = 0;
    if (!password) return 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score; // 0 to 4
  }

  function updatePasswordStrengthUI(password) {
    const score = checkPasswordStrength(password);
    const seg1 = document.getElementById('strengthSeg1');
    const seg2 = document.getElementById('strengthSeg2');
    const seg3 = document.getElementById('strengthSeg3');
    const label = document.getElementById('strengthText');

    if (!seg1 || !seg2 || !seg3 || !label) return;

    // Reset
    seg1.className = 'strength-segment';
    seg2.className = 'strength-segment';
    seg3.className = 'strength-segment';

    if (score <= 1) {
      if (password.length > 0) seg1.classList.add('active-weak');
      label.textContent = password.length > 0 ? 'Weak (Add numbers & special characters)' : 'Password must be at least 8 characters';
    } else if (score === 2 || score === 3) {
      seg1.classList.add('active-medium');
      seg2.classList.add('active-medium');
      label.textContent = 'Moderate (Good strength)';
    } else if (score >= 4) {
      seg1.classList.add('active-strong');
      seg2.classList.add('active-strong');
      seg3.classList.add('active-strong');
      label.textContent = 'Strong (Excellent security)';
    }
  }

  // Handle Registration submission
  function handleRegistration(event) {
    if (event) event.preventDefault();

    const fullName = document.getElementById('regFullName')?.value.trim();
    const email = document.getElementById('regEmail')?.value.trim();
    const mobile = document.getElementById('regMobile')?.value.trim();
    const password = document.getElementById('regPassword')?.value;
    const confirmPassword = document.getElementById('regConfirmPassword')?.value;
    const dob = document.getElementById('regDob')?.value;
    const state = document.getElementById('regState')?.value;
    const institution = document.getElementById('regInstitution')?.value;
    const studentId = document.getElementById('regStudentId')?.value.trim();
    const terms = document.getElementById('regTerms')?.checked;
    const btnSubmit = document.getElementById('regSubmitBtn');

    if (!fullName || !email || !mobile || !password || !institution || !studentId) {
      DSMS.showToast('Please fill all required mandatory fields.', 'warning', 'Incomplete Form');
      return false;
    }

    if (password !== confirmPassword) {
      DSMS.showToast('Password and confirmation password do not match.', 'danger', 'Mismatch');
      return false;
    }

    if (checkPasswordStrength(password) < 2) {
      DSMS.showToast('Please choose a stronger password with numbers or symbols.', 'warning', 'Weak Password');
      return false;
    }

    if (!terms) {
      DSMS.showToast('You must agree to the National Scholarship Terms & Verification Policy.', 'warning', 'Terms Required');
      return false;
    }

    if (btnSubmit) {
      btnSubmit.disabled = true;
      btnSubmit.innerHTML = '<span class="spinner"></span> Registering Account...';
    }

    setTimeout(() => {
      const users = DSMS.getStore('users', []);
      const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());

      if (exists) {
        if (btnSubmit) {
          btnSubmit.disabled = false;
          btnSubmit.innerHTML = '<i class="fas fa-user-plus"></i> Complete Student Registration';
        }
        DSMS.showToast('An account with this email address already exists. Please log in.', 'warning', 'Email Taken');
        return;
      }

      const newUser = {
        id: 'usr-student-' + Date.now(),
        name: fullName,
        email: email,
        password: password,
        role: 'student',
        phone: mobile,
        dob: dob,
        state: state,
        institution: institution,
        studentId: studentId,
        course: 'Undergraduate Program',
        year: '1st Year',
        address: state + ', India'
      };

      users.push(newUser);
      DSMS.setStore('users', users);
      DSMS.setCurrentUser(newUser);

      DSMS.showToast('Registration completed successfully! Welcome to ScholarSetu.', 'success', 'Account Created');

      setTimeout(() => {
        window.location.href = 'student-dashboard.html';
      }, 900);
    }, 700);

    return false;
  }

  // Toggle Password Field Visibility
  function togglePasswordVisibility(inputId, btnEl) {
    const input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      if (btnEl) btnEl.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
      input.type = 'password';
      if (btnEl) btnEl.innerHTML = '<i class="fas fa-eye"></i>';
    }
  }

  // Role Guard Helper
  function requireRole(allowedRoles) {
    const user = DSMS.getCurrentUser();
    if (!user) {
      DSMS.showToast('Authentication required to access this portal page.', 'warning', 'Session Required');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 600);
      return false;
    }

    if (!allowedRoles.includes(user.role)) {
      DSMS.showToast(`Access Denied. This area is reserved for ${allowedRoles.join('/')} users.`, 'danger', 'Unauthorized');
      setTimeout(() => {
        if (user.role === 'student') window.location.href = 'student-dashboard.html';
        else if (user.role === 'institution') window.location.href = 'institution-dashboard.html';
        else if (user.role === 'authority') window.location.href = 'authority-dashboard.html';
      }, 800);
      return false;
    }

    return true;
  }

  return {
    fillDemoLogin,
    handleLogin,
    handleRegistration,
    checkPasswordStrength,
    updatePasswordStrengthUI,
    togglePasswordVisibility,
    requireRole
  };
})();
