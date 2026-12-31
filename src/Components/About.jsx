
import React, { useState } from 'react';
import mypic from '../assets/Images/mypic.jpg';

const About = () => {

    const [showMore, setShowMore] = useState(false);

    return (
        <section id="about">

            <h1 className="section-title">Our Message</h1>

            <div className="msg">

                {/* IMAGE */}
                <div className="msg-img">
                    <img src={mypic} alt="Restaurant owner" />
                </div>

                {/* MESSAGE */}
                <div className="msg-text">

                    <p>
                        WELCOME TO OUR RESTAURANT!

                        <br />

                        Are you craving something delicious, fresh, and full
                        of flavor? Look no further! We are here to serve you
                        an unforgettable food experience with amazing taste,
                        quality ingredients, and excellent customer service.

                        <br /><br />

                        WHY CHOOSE US?

                        <br /><br />

                        Delicious Food – Enjoy mouthwatering dishes prepared
                        with authentic flavors.

                        <br /><br />

                        Fresh Ingredients – We focus on freshness, quality,
                        and great taste.

                        <br /><br />

                        Quality Preparation – Every dish is prepared with
                        care and dedication.

                        <br /><br />

                        Fast Service – We value your time and do our best
                        to serve you quickly.

                        <br /><br />

                        {showMore && (
                            <>
                                Thank you for choosing us and being part of
                                our food-loving family. Your love and support
                                motivate us to serve you better every day! ❤️
                            </>
                        )}

                    </p>

                    <button
                        type="button"
                        className="read-btn"
                        onClick={() => setShowMore(!showMore)}
                    >
                        {showMore ? 'Read Less' : 'Read More'}
                    </button>

                </div>

            </div>

        </section>
    );
};

export default About;
