import { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: ''
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
    setSuccess('');
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter valid email";
    }

    if (!formData.course.trim()) {
      newErrors.course = "Course is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSuccess("Form submitted successfully");
      setFormData({ name: '', email: '', course: '' });
    }
  };

  return (
    <div style={{width: "400px", margin: "20px auto", fontFamily: "Arial"}}>
      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label><br />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{border: errors.name ? "2px solid red" : "1px solid black", width: "100%", padding: "8px"}}
          />
          <p style={{color: "red"}}>{errors.name}</p>
        </div>

        <div>
          <label>Email:</label><br />
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{border: errors.email ? "2px solid red" : "1px solid black", width: "100%", padding: "8px"}}
          />
          <p style={{color: "red"}}>{errors.email}</p>
        </div>

        <div>
          <label>Course:</label><br />
          <input
            type="text"
            name="course"
            value={formData.course}
            onChange={handleChange}
            style={{border: errors.course ? "2px solid red" : "1px solid black", width: "100%", padding: "8px"}}
          />
          <p style={{color: "red"}}>{errors.course}</p>
        </div>

        <button type="submit">SUBMIT</button>
      </form>

      <p style={{color: "green", fontWeight: "bold"}}>{success}</p>
    </div>
  );
}

export default App;