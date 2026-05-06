import { useState } from 'react';

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validate Form
  const validate = () => {
    let newErrors = {};

    if (!form.name) newErrors.name = 'Name is required';
    if (!form.email) newErrors.email = 'Email is required';
    if (!form.phone) newErrors.phone = 'Phone is required';
    if (form.phone.length !== 10) newErrors.phone = 'Phone must be 10 digits';
    if (!form.password) newErrors.password = 'Password is required';
    if (form.password.length < 6) newErrors.password = 'Minimum 6 characters';
    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';

    return newErrors;
  };

  // Handle Submit
  const handleSubmit = () => {
    const foundErrors = validate();

    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
    } else {
      setErrors({});
      setSuccess(true);
      console.log('Registered Successfully:', form);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>Create Account</h2>

        {/* Success Message */}
        {success && (
          <p style={styles.success}>✅ Registration Successful!</p>
        )}

        {/* Name */}
        <div style={styles.inputGroup}>
          <label>Full Name</label>
          <input
            style={styles.input}
            type="text"
            name="name"
            placeholder="Enter your full name"
            onChange={handleChange}
          />
          {errors.name && <p style={styles.error}>{errors.name}</p>}
        </div>

        {/* Email */}
        <div style={styles.inputGroup}>
          <label>Email</label>
          <input
            style={styles.input}
            type="email"
            name="email"
            placeholder="Enter your email"
            onChange={handleChange}
          />
          {errors.email && <p style={styles.error}>{errors.email}</p>}
        </div>

        {/* Phone */}
        <div style={styles.inputGroup}>
          <label>Phone Number</label>
          <input
            style={styles.input}
            type="tel"
            name="phone"
            placeholder="Enter 10 digit phone number"
            onChange={handleChange}
          />
          {errors.phone && <p style={styles.error}>{errors.phone}</p>}
        </div>

        {/* Password */}
        <div style={styles.inputGroup}>
          <label>Password</label>
          <input
            style={styles.input}
            type="password"
            name="password"
            placeholder="Minimum 6 characters"
            onChange={handleChange}
          />
          {errors.password && <p style={styles.error}>{errors.password}</p>}
        </div>

        {/* Confirm Password */}
        <div style={styles.inputGroup}>
          <label>Confirm Password</label>
          <input
            style={styles.input}
            type="password"
            name="confirmPassword"
            placeholder="Re-enter your password"
            onChange={handleChange}
          />
          {errors.confirmPassword && (
            <p style={styles.error}>{errors.confirmPassword}</p>
          )}
        </div>

        {/* Submit Button */}
        <button style={styles.button} onClick={handleSubmit}>
          Register
        </button>

        <p style={{ textAlign: 'center', marginTop: '10px' }}>
          Already have an account?{' '}
          <a href="#" style={{ color: '#4f46e5' }}>Login</a>
        </p>
      </div>
    </div>
  );
}

// Styles
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f3f4f6',
  },
  box: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '400px',
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#1f2937',
  },
  inputGroup: {
    marginBottom: '15px',
  },
  input: {
    width: '100%',
    padding: '10px',
    marginTop: '5px',
    borderRadius: '6px',
    border: '1px solid #d1d5db',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  button: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '10px',
  },
  error: {
    color: 'red',
    fontSize: '12px',
    marginTop: '4px',
  },
  success: {
    backgroundColor: '#d1fae5',
    color: '#065f46',
    padding: '10px',
    borderRadius: '6px',
    textAlign: 'center',
    marginBottom: '15px',
  },
};

export default Register;