import React from 'react'

export const Formhandle = () => {
    const[formData, setFormData] = React.useState({
        name: "",
        email: "",
        password: "",
        gender: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }
    
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    }
    return (
     <div>
    <h2>Registration Form</h2>

    <form onSubmit={handleSubmit}>
        <input
            type="text"
            placeholder="Enter your name"
            name="name"
            value={formData.name}
            onChange={handleChange}
        />
        <br />
        <br />

        <input
            type="email"
            placeholder="Enter your email"
            name="email"
            value={formData.email}
            onChange={handleChange}
        />
        <br />
        <br />

        <input
            type="password"
            placeholder="Enter your password"
            name="password"
            value={formData.password}
            onChange={handleChange}
        />
        <br />
        <br />

        <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
        >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
        </select>

        <br />
        <br />

        <button type="submit">Register</button>
    </form>
</div>
    )
    }
export default Formhandle;