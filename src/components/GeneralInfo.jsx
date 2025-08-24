// src/components/GeneralInfo.jsx
import React, { useState, useEffect } from "react";
import { User, Pen, Save } from "lucide-react";
import "../styles/GeneralInfo.css";

// General Info Component (Name, Email, Phone)
export default function GeneralInfo({ data, onUpdate, isEditing }) {
    const [isSectionEditing, setIsSectionEditing] = useState(false);
    const [tempData, setTempData] = useState(data);

    // Sync internal state with props when isEditing changes
    useEffect(() => {
        if (!isEditing) {
            setIsSectionEditing(false);
        }
    }, [isEditing]);

    // Handle changes in input fields
    const handleChange = (e) => {
        const { name, value } = e.target;
        setTempData((prevData) => ({ ...prevData, [name]: value }));
    };

    // Handle form submission
    const handleSubmit = () => {
        onUpdate(tempData); // Update the parent's state
        setIsSectionEditing(false);
    };

    return (
        <div className="general-info-section">
            <div className="section-header">
                <h2 className="section-title">
                    <User className="section-icon" />
                    General Information
                </h2>
                {isEditing &&
                    (isSectionEditing ? (
                        <button onClick={handleSubmit} className="save-button">
                            <Save size={18} />
                            Save
                        </button>
                    ) : (
                        <button
                            onClick={() => {
                                setTempData(data); // Pre-populate with current data
                                setIsSectionEditing(true);
                            }}
                            className="edit-button"
                        >
                            <Pen size={18} />
                            Edit
                        </button>
                    ))}
            </div>

            {isSectionEditing && isEditing ? (
                <div className="general-info-form">
                    <label className="input-group">
                        <span className="input-label">Name</span>
                        <input
                            type="text"
                            name="name"
                            value={tempData.name}
                            onChange={handleChange}
                            className="input-field"
                        />
                    </label>
                    <label className="input-group">
                        <span className="input-label">Email</span>
                        <input
                            type="email"
                            name="email"
                            value={tempData.email}
                            onChange={handleChange}
                            className="input-field"
                        />
                    </label>
                    <label className="input-group">
                        <span className="input-label">Phone</span>
                        <input
                            type="tel"
                            name="phone"
                            value={tempData.phone}
                            onChange={handleChange}
                            className="input-field"
                        />
                    </label>
                </div>
            ) : (
                <div className="general-info-display">
                    <p className="display-info">
                        <span className="info-label">Name:</span> {data.name}
                    </p>
                    <p className="display-info">
                        <span className="info-label">Email:</span> {data.email}
                    </p>
                    <p className="display-info">
                        <span className="info-label">Phone:</span> {data.phone}
                    </p>
                </div>
            )}
        </div>
    );
}
