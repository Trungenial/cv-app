// src/App.jsx
import React, { useState } from "react";
import GeneralInfo from "./components/GeneralInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import "./index.css";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// The main App component that holds the top-level state and renders all other components.
export default function App() {
    // State to hold all the CV data. This is the single source of truth.
    const [cvData, setCvData] = useState({
        generalInfo: {
            name: "John Doe",
            email: "john.doe@example.com",
            phone: "123-456-7890",
        },
        education: [
            {
                id: "edu-1",
                school: "University of Engineering",
                title: "B.S. Computer Science",
                date: "2015-2019",
            },
            {
                id: "edu-2",
                school: "High School of Science",
                title: "High School Diploma",
                date: "2011-2015",
            },
        ],
        experience: [
            {
                id: "exp-1",
                company: "Tech Solutions Inc.",
                position: "Software Engineer",
                responsibilities: "Developed and maintained web applications.",
                fromDate: "2019",
                untilDate: "2023",
            },
            {
                id: "exp-2",
                company: "Digital Agency",
                position: "Junior Developer",
                responsibilities: "Assisted in front-end development.",
                fromDate: "2018",
                untilDate: "2019",
            },
        ],
    });

    // State to control the preview mode.
    const [isPreviewMode, setIsPreviewMode] = useState(false);

    // Function to update the general info state.
    const updateGeneralInfo = (newInfo) => {
        setCvData((prevData) => ({ ...prevData, generalInfo: newInfo }));
    };

    // Function to update the education state.
    const updateEducation = (newEducation) => {
        setCvData((prevData) => ({ ...prevData, education: newEducation }));
    };

    // Function to update the experience state.
    const updateExperience = (newExperience) => {
        setCvData((prevData) => ({ ...prevData, experience: newExperience }));
    };

    // Function to handle PDF export
    const exportPdf = () => {
        const input = document.getElementById("cv-builder-container");
        if (!input) {
            console.error('Element with ID "cv-builder-container" not found.');
            return;
        }

        html2canvas(input, {
            scale: 2, // Increase scale for better quality
            useCORS: true, // Needed if you have images from other domains
            windowWidth: input.scrollWidth,
            windowHeight: input.scrollHeight,
        })
            .then((canvas) => {
                const imgData = canvas.toDataURL("image/png");
                const pdf = new jsPDF("p", "mm", "a4");
                const imgWidth = 210; // A4 width in mm
                const pageHeight = 297; // A4 height in mm
                const imgHeight = (canvas.height * imgWidth) / canvas.width;
                let heightLeft = imgHeight;
                let position = 0;

                pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;

                while (heightLeft > 0) {
                    position = heightLeft - imgHeight;
                    pdf.addPage();
                    pdf.addImage(
                        imgData,
                        "PNG",
                        0,
                        position,
                        imgWidth,
                        imgHeight
                    );
                    heightLeft -= pageHeight;
                }

                pdf.save("my-cv.pdf");
            })
            .catch((err) => {
                console.error("Error generating PDF:", err);
            });
    };

    return (
        <div className="app-container">
            <div className="button-container">
                {isPreviewMode ? (
                    <>
                        <button
                            className="cv-button"
                            onClick={() => setIsPreviewMode(false)}
                        >
                            Edit CV
                        </button>
                        <button
                            className="cv-button primary"
                            onClick={exportPdf}
                        >
                            Export to PDF
                        </button>
                    </>
                ) : (
                    <button
                        className="cv-button primary"
                        onClick={() => setIsPreviewMode(true)}
                    >
                        Preview CV
                    </button>
                )}
            </div>
            <div
                id="cv-builder-container"
                className={`cv-builder-container ${
                    isPreviewMode ? "preview-mode" : ""
                }`}
            >
                <h1 className="main-title">CV Builder</h1>
                <GeneralInfo
                    data={cvData.generalInfo}
                    onUpdate={updateGeneralInfo}
                    isEditing={!isPreviewMode}
                />
                <Education
                    data={cvData.education}
                    onUpdate={updateEducation}
                    isEditing={!isPreviewMode}
                />
                <Experience
                    data={cvData.experience}
                    onUpdate={updateExperience}
                    isEditing={!isPreviewMode}
                />
            </div>
        </div>
    );
}
