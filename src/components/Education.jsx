// src/components/Education.jsx
import React, { useState, useEffect } from "react";
import { GraduationCap, Pen, Save } from "lucide-react";
import "../styles/Education.css";

// Education Component (School, Title, Date)
export default function Education({ data, onUpdate, isEditing }) {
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
        <div className="education-section">
            <div className="section-header">
                <h2 className="section-title">
                    <GraduationCap className="section-icon" />
                    Educational Experience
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
                <div className="education-form-container">
                    {tempData.map((item) => (
                        <div key={item.id} className="education-form-item">
                            <label className="input-group">
                                <span className="input-label">School</span>
                                <input
                                    type="text"
                                    name="school"
                                    value={item.school}
                                    onChange={(e) => handleChange(e, item.id)}
                                    className="input-field"
                                />
                            </label>
                            <label className="input-group">
                                <span className="input-label">
                                    Title of Study
                                </span>
                                <input
                                    type="text"
                                    name="title"
                                    value={item.title}
                                    onChange={(e) => handleChange(e, item.id)}
                                    className="input-field"
                                />
                            </label>
                            <label className="input-group">
                                <span className="input-label">
                                    Date of Study
                                </span>
                                <input
                                    type="text"
                                    name="date"
                                    value={item.date}
                                    onChange={(e) => handleChange(e, item.id)}
                                    className="input-field"
                                />
                            </label>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="education-display-container">
                    {data.map((item) => (
                        <div key={item.id} className="education-display-item">
                            <h3 className="education-title">
                                {item.title} at {item.school}
                            </h3>
                            <p className="education-date">{item.date}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
