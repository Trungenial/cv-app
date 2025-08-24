// src/components/Experience.jsx
import React, { useState, useEffect } from "react";
import { Briefcase, Pen, Save } from "lucide-react";
import "../styles/Experience.css";

// Experience Component (Company, Position, Responsibilities, Dates)
export default function Experience({ data, onUpdate, isEditing }) {
    const [isSectionEditing, setIsSectionEditing] = useState(false);
    const [tempData, setTempData] = useState(data);

    // Sync internal state with props when isEditing changes
    useEffect(() => {
        if (!isEditing) {
            setIsSectionEditing(false);
        }
    }, [isEditing]);

    const handleChange = (e, id) => {
        const { name, value } = e.target;
        setTempData((prevItems) =>
            prevItems.map((item) =>
                item.id === id ? { ...item, [name]: value } : item
            )
        );
    };

    const handleSubmit = () => {
        onUpdate(tempData);
        setIsSectionEditing(false);
    };

    return (
        <div className="experience-section">
            <div className="section-header">
                <h2 className="section-title">
                    <Briefcase className="section-icon" />
                    Practical Experience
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
                                setTempData(data);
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
                <div className="experience-form-container">
                    {tempData.map((item) => (
                        <div key={item.id} className="experience-form-item">
                            <label className="input-group">
                                <span className="input-label">
                                    Company Name
                                </span>
                                <input
                                    type="text"
                                    name="company"
                                    value={item.company}
                                    onChange={(e) => handleChange(e, item.id)}
                                    className="input-field"
                                />
                            </label>
                            <label className="input-group">
                                <span className="input-label">
                                    Position Title
                                </span>
                                <input
                                    type="text"
                                    name="position"
                                    value={item.position}
                                    onChange={(e) => handleChange(e, item.id)}
                                    className="input-field"
                                />
                            </label>
                            <label className="input-group full-width">
                                <span className="input-label">
                                    Main Responsibilities
                                </span>
                                <textarea
                                    name="responsibilities"
                                    value={item.responsibilities}
                                    onChange={(e) => handleChange(e, item.id)}
                                    rows="3"
                                    className="input-field textarea"
                                ></textarea>
                            </label>
                            <label className="input-group">
                                <span className="input-label">Start Date</span>
                                <input
                                    type="text"
                                    name="fromDate"
                                    value={item.fromDate}
                                    onChange={(e) => handleChange(e, item.id)}
                                    className="input-field"
                                />
                            </label>
                            <label className="input-group">
                                <span className="input-label">End Date</span>
                                <input
                                    type="text"
                                    name="untilDate"
                                    value={item.untilDate}
                                    onChange={(e) => handleChange(e, item.id)}
                                    className="input-field"
                                />
                            </label>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="experience-display-container">
                    {data.map((item) => (
                        <div key={item.id} className="experience-display-item">
                            <h3 className="experience-title">
                                {item.position} at {item.company}
                            </h3>
                            <p className="experience-date">
                                {item.fromDate} - {item.untilDate}
                            </p>
                            <p className="experience-responsibilities">
                                {item.responsibilities}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
