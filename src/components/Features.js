import React, { useState } from 'react';
import features_1 from '../assets/img/features-1.jpg'
import features_2 from '../assets/img/features-2.jpg'
import features_3 from '../assets/img/features-3.jpg'
import features_4 from '../assets/img/features-4.jpg'


const Features = () => {
  const [activeTab, setActiveTab] = useState('features-tab-1');

  const tabs = [
    {
      id: 'features-tab-1',
      title: 'Planning',
      content: {
        heading: 'Comprehensive Project Planning',
        description: 'Our detailed planning process ensures that every aspect of your project is carefully considered before construction begins.',
        points: [
          'Thorough site analysis and evaluation',
          'Detailed project scheduling and phasing',
          'Comprehensive budget development and cost control',
          'Risk assessment and mitigation strategies'
        ],
        image: features_1
      }
    },
    {
      id: 'features-tab-2',
      title: 'Design',
      content: {
        heading: 'Innovative Architectural Design',
        description: 'Our design team creates functional, aesthetically pleasing spaces that maximize value and meet your specific needs.',
        points: [
          'Custom architectural solutions tailored to your vision',
          '3D modeling and virtual reality walkthroughs',
          'Sustainable design principles and green building techniques',
          'Value engineering to optimize project budget'
        ],
        image: features_2
      }
    },
    {
      id: 'features-tab-3',
      title: 'Execution',
      content: {
        heading: 'Precise Project Execution',
        description: 'Our experienced construction teams deliver quality craftsmanship with attention to detail and strict adherence to timelines.',
        points: [
          'Skilled tradespeople with specialized expertise',
          'Quality assurance protocols at every construction phase',
          'Regular progress reporting and communication',
          'Adaptive problem-solving for unexpected challenges'
        ],
        image:features_3
      }
    },
    {
      id: 'features-tab-4',
      title: 'Completion',
      content: {
        heading: 'Thorough Project Completion',
        description: 'We ensure a smooth transition to occupancy with comprehensive commissioning and customer support.',
        points: [
          'Detailed final inspections and quality checks',
          'Comprehensive documentation and operation manuals',
          'Client training on systems and maintenance',
          'Post-construction support and warranty services'
        ],
        image: features_4
      }
    }
  ];

  return (
    <section id="features" className="features section">
      <div className="container">
        <ul className="nav nav-tabs row g-2 d-flex" data-aos="fade-up" data-aos-delay="100" role="tablist">
          {tabs.map((tab, index) => (
            <li key={tab.id} className="nav-item col-3" role="presentation">
              <button
                className={`nav-link ${activeTab === tab.id ? 'active show' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                role="tab"
                aria-selected={activeTab === tab.id}
              >
                <h4>{tab.title}</h4>
              </button>
            </li>
          ))}
        </ul>

        <div className="tab-content" data-aos="fade-up" data-aos-delay="200">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`tab-pane fade ${activeTab === tab.id ? 'active show' : ''}`}
              id={tab.id}
              role="tabpanel"
            >
              <div className="row">
                <div className="col-lg-6 order-2 order-lg-1 mt-3 mt-lg-0 d-flex flex-column justify-content-center">
                  <h3>{tab.content.heading}</h3>
                  <p className="fst-italic">
                    {tab.content.description}
                  </p>
                  <ul>
                    {tab.content.points.map((point, index) => (
                      <li key={index}>
                        <i className="bi bi-check2-all"></i> 
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-lg-6 order-1 order-lg-2 text-center">
                  <img src={tab.content.image} alt={tab.title} className="img-fluid" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;