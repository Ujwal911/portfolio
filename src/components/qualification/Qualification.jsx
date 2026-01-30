import React from 'react'
import './qualification.css'
import { useState } from 'react';

const Qualification = () => {
    const [toggleState, setToggleState] = useState(1);

    const toggleTab = (index) => {
        setToggleState(index);
    };

    return (
        <section className="qualification section">
            <h2 className="section__title">Qualification</h2>
            <span className="section__subtitle">My personal journey</span>

            <div className="qualification__container container">
                <div className="qualification__tabs">
                    <div
                        className={
                            toggleState === 1
                                ? 'qualification__button qualification__active button--flex'
                                : 'qualification__button button--flex'
                        }
                        onClick={() => toggleTab(1)}
                    >
                        <i className="uil uil-graduation-cap qualification__icon"></i>
                        Education
                    </div>

                    <div
                        className={
                            toggleState === 2
                                ? 'qualification__button qualification__active button--flex'
                                : 'qualification__button button--flex'
                        }
                        onClick={() => toggleTab(2)}
                    >
                        <i className="uil uil-briefcase-alt qualification__icon"></i>
                        Experience
                    </div>
                </div>

                <div className="qualification__sections">

                    {/* ================= EXPERIENCE ================= */}
                    <div
                        className={
                            toggleState === 2
                                ? "qualification__content qualification__content-active"
                                : "qualification__content"
                        }
                    >
                        {/* Freelance Web Developer */}
                        <div className="qualification__data">
                            <div>
                                <h3 className="qualification__title">Freelance Web Developer</h3>
                                <span className="qualification__subtitle">Self-employed</span>
                                <div className="qualification__calender">
                                    <i className="uil uil-calendar-alt"></i>
                                    Jul 2025 – Present
                                </div>
                            </div>

                            <div>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>
                        </div>

                        {/* Admin Assistant */}
                        <div className="qualification__data">
                            <div></div>

                            <div>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>

                            <div>
                                <h3 className="qualification__title">Admin Assistant</h3>
                                <span className="qualification__subtitle">
                                    MBR Security Services, Dubai
                                </span>
                                <div className="qualification__calender">
                                    <i className="uil uil-calendar-alt"></i>
                                    Oct 2022 – Jun 2025
                                </div>
                            </div>
                        </div>

                        {/* Academic & Personal Projects */}
                        <div className="qualification__data">
                            <div>
                                <h3 className="qualification__title">Web Development Projects</h3>
                                <span className="qualification__subtitle">
                                    Academic & Personal Projects
                                </span>
                                <div className="qualification__calender">
                                    <i className="uil uil-calendar-alt"></i>
                                    2021 – 2024
                                </div>
                            </div>

                            <div>
                                <span className="qualification__rounder"></span>
                            </div>
                        </div>
                    </div>

                    {/* ================= EDUCATION ================= */}
                    <div
                        className={
                            toggleState === 1
                                ? "qualification__content qualification__content-active"
                                : "qualification__content"
                        }
                    >
                        {/* MSc Computing */}
                        <div className="qualification__data">
                            <div>
                                <h3 className="qualification__title">MSc Computing</h3>
                                <span className="qualification__subtitle">
                                    University of East London
                                </span>
                                <div className="qualification__calender">
                                    <i className="uil uil-calendar-alt"></i>
                                    Sep 2024 – Jan 2026
                                </div>
                            </div>

                            <div>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>
                        </div>

                        {/* BSc Computing */}
                        <div className="qualification__data">
                            <div></div>

                            <div>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>

                            <div>
                                <h3 className="qualification__title">BSc (Hons) Computing</h3>
                                <span className="qualification__subtitle">
                                    Softwarica College of IT & E-commerce
                                </span>
                                <div className="qualification__calender">
                                    <i className="uil uil-calendar-alt"></i>
                                    Sep 2018 – Sep 2021
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Qualification
