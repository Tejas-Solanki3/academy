import React from "react";

import '../css/hero.css';

const Hero = () => {
    return (
        <div className="hero-section">
            <h1>Why Khan Academy works</h1>
            <div className="hero-features-row">
                <div className="hero-feature">
                    <img src="https://cdn.kastatic.org/images/lohp/personalized_learning_icon.png" alt="Personalized Learning Icon" className="hero-icon"/>
                    <h3>Personalized learning</h3>
                    <p>Students practice at their own pace, first filling in gaps in their understanding and then accelerating their learning.</p>
                </div>
                <div className="hero-feature">
                    <img src="https://cdn.kastatic.org/images/lohp/trusted_content_icon.png" alt="Trusted Content Icon" className="hero-icon"/>
                    <h3>Trusted content</h3>
                    <p>Created by experts, Khan Academy's library of trusted, standards-aligned practice and lessons covers math K-12 through early college, grammar, science, history, SAT®, and more. It's all free for learners and teachers.</p>
                </div>
                <div className="hero-feature">
                    <img src="https://cdn.kastatic.org/images/lohp/empower_teachers_icon.png" alt="Empower Teachers Icon" className="hero-icon"/>
                    <h3>Tools to empower teachers</h3>
                    <p>With Khan Academy, teachers can identify gaps in their students' understanding, tailor instruction, and meet the needs of every student.</p>
                </div>
            </div>
        </div>
    )
}

export default Hero;