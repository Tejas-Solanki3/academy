import React from 'react';
import '../css/teachers.css';

const Teachers = () => {
    return (
        <div className = "teachers-section">
                <img src="https://cdn.kastatic.org/images/lohp/faces_collage_2@2x.png" alt ="Teachers Collage" className="teachers-image"/>
                <div className="teachers-content">
                    <h2>“I'm finally able to truly differentiate my classroom. This has been priceless for my student's engagement.”</h2>
                    <br>
                    </br>
                    <h3> UDAYA LAKSHMI PALAPALA / Middle school Coordinator / Hyderabad, Telangana </h3>
                    <br>
                    </br>
                    <p> We empower teachers to support their entire classroom. 90% of US teachers who have used Khan Academy have found us effective. </p>

                <button className="btn-primary">Teachers,start here</button>
            </div>
        </div>
    )
}

export default Teachers;