import React from "react";
import '../css/landing.css';



const Landing = () => {
    return (   
        <section className="landing">
            <div className="landing-row">
                <img src="https://cdn.kastatic.org/images/lohp/hero_student_collage_IN_2x.png" alt="Students Collage" className="landing-image"/>
                <div className="landing-content">
                    <h1>For every student,
                        every classroom. Real results. </h1>
                    <p>We're a nonprofit with the mission to provide a free, world-class education for anyone, anywhere.</p>
                    <div className="landing-buttons">
                        <button className="btn-secondary">Learners</button>
                        <button className="btn-secondary">Teachers</button>
                        <button className="btn-secondary">Parents</button>
                    </div>
                </div>
            </div>

        </section>
        
    )
}

export default Landing;
