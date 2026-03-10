import { useState, useEffect } from 'react';

const INITIAL_STATE = { name: '', email: '', age: '' };

export default function StudentForm({ onSubmit, editingStudent, onCancel }) {
    const [formData, setFormData] = useState(INITIAL_STATE);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (editingStudent) {
            setFormData({
                name: editingStudent.name,
                email: editingStudent.email,
                age: editingStudent.age
            });
            setErrors({});
        } else {
            setFormData(INITIAL_STATE);
        }
    }, [editingStudent]);

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.age) newErrors.age = 'Age is required';

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        onSubmit(formData);
        if (!editingStudent) setFormData(INITIAL_STATE);
    };

    return (
        <section className="form-section">
            <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>
            <form onSubmit={handleSubmit} className="student-form">
                <div className="form-group">
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    {errors.name && <span className="error">{errors.name}</span>}
                </div>

                <div className="form-group">
                    <input
                        type="text"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <span className="error">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age}
                        onChange={handleChange}
                    />
                    {errors.age && <span className="error">{errors.age}</span>}
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-submit">
                        {editingStudent ? 'Update Student' : 'Add Student'}
                    </button>
                    {editingStudent && (
                        <button type="button" onClick={onCancel} className="btn-cancel">
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </section>
    );
}