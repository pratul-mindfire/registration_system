import { useState, type ChangeEvent,type SubmitEvent } from "react";
import "./App.css";

interface FormData {
  name: string;
  email: string;
  age: string;
}

function App() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    age: ""
  });
  const [users, setUsers] = useState<FormData[]>([]);
  const [errors, setErrors] = useState<FormData>({
    name: "",
    email: "",
    age: ""
  })
  const [editRow, setEditRow] = useState<number | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors:FormData = {
      name: "",
      email: "",
      age: ""
    };

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }else if(!(formData.name.length>2)){
      newErrors.name = "Name should be greater than 3 character";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    // Age validation
    if (!formData.age) {
      newErrors.age = "Age is required";
    } else if (Number(formData.age) <= 0) {
      newErrors.age = "Age must be greater than 0";
    }

    setErrors(newErrors);
    return (!newErrors.name && !newErrors.email && !newErrors.age);
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    if (editRow !== null) {
      const tempUsers = [...users];
      tempUsers[editRow] = formData;
      setUsers(tempUsers);
      setEditRow(null);
    } else {
      setUsers([...users, formData]);
    }
    setFormData({ name: "", email: "", age: "" });
  };

  const handleEdit = (index:number) => {
    setFormData(users[index]);
    setEditRow(index);
  };

  const handleDelete = (index:number) => {
    setUsers(users.splice(index,1))
  };

  return (
    <div className="container">
      {/* Left Panel - Registration Form */}
      <div className="left-panel">
        <h2>Registration Form</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? "error-input" : ""}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? "error-input" : ""}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            className={errors.age ? "error-input" : ""}
          />
          {errors.age && <span className="error-text">{errors.age}</span>}
          <button type="submit">Register</button>
        </form>
      </div>

      {/* Right Panel - Data Table */}
      <div className="right-panel">
        <h2>Registered Users</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th className="edit-th">Edit</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                <td className="edit-btns">
                  <button className="edit-btn" onClick={() => handleEdit(index)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
