
import React from 'react';

const servicesData = [
    {
        icon: '🏨',
        title: 'Luxury Accommodation',
        description: 'Enjoy comfortable, elegant and fully equipped rooms for a relaxing stay.'
    },
    {
        icon: '🍽️',
        title: 'Fine Dining',
        description: 'Enjoy delicious meals, refreshing drinks and exceptional dining experiences.'
    },
    {
        icon: '🏊',
        title: 'Swimming Pool',
        description: 'Relax and refresh yourself with our swimming and recreational facilities.'
    },
    {
        icon: '🎉',
        title: 'Events & Celebrations',
        description: 'Celebrate birthdays, weddings and special occasions with us.'
    },
    {
        icon: '🌴',
        title: 'Outdoor Recreation',
        description: 'Enjoy beautiful surroundings and memorable outdoor activities.'
    },
    {
        icon: '🚗',
        title: 'Parking & Assistance',
        description: 'Enjoy convenient parking and helpful guest assistance throughout your stay.'
    }
];

const Services = () => {
    return (
        <section className="services" id="services">

            <h1 className="section-title">Our Services</h1>

            <p className="services-subtitle">
                Experience comfort, luxury and unforgettable moments
                with IZA Resorts.
            </p>

            <div className="services-container">

                {servicesData.map((service, index) => (
                    <div className="service-card" key={index}>

                        <div className="service-icon">
                            {service.icon}
                        </div>

                        <h2>{service.title}</h2>

                        <p>{service.description}</p>

                    </div>
                ))}

            </div>

        </section>
    );
};

export default Services;
