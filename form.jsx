import { useState } from "react";

export default function Form() {
    let [formData, setFormData] = useState({
        fullName: "",
        userName: "",
        password: ""
    });

    let handleInputChange = (event) => {
        setFormData((currData) => {
            return { ...currData, [event.target.name]: event.target.value };
        });
    };

    let handleFormSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
        setFormData({
            fullName: "",
            userName: "",
            password: ""
        });
    };

    return (
        <form onSubmit={handleFormSubmit}   >
            <label htmlFor="fullName">Full Name</label>
            <input
                placeholder="enter your name"
                type="text"
                value={formData.fullName}
                id="fullName"
                name="fullName"
                onChange={handleInputChange}
            />
            <br></br>
            <br></br>
            <label htmlFor="username">User Name</label>
            <input
                placeholder="enter your username "
                type="text"
                value={formData.userName}
                id="username"
                name="userName"
                onChange={handleInputChange}
            />
            <br></br>
            <br></br>
            <label htmlFor="password">Password</label>
            <input
                placeholder="enter your password"
                type="password"
                value={formData.password}
                id="password"
                name="password"
                onChange={handleInputChange}
            />
            <br></br>
            <br></br>
            <button type="submit">Submit</button>
        </form>
    );
};