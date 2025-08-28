import React from 'react';

const FeaturesCards = () => {
  const features = [
    {
      title: "Comprehensive Project Planning",
      description: "Detailed project planning and feasibility studies to ensure your construction project starts on the right foundation with clear objectives and realistic timelines.",
      items: [
        "Site analysis and evaluation",
        "Budget development and cost control",
        "Project scheduling and phasing",
        "Risk assessment and mitigation strategies"
      ],
      delay: 100
    },
    {
      title: "Quality Assurance Systems",
      description: "Rigorous quality control processes at every stage of construction to deliver exceptional results that meet the highest industry standards.",
      items: [
        "Material quality verification",
        "Workmanship standards enforcement",
        "Compliance with building codes",
        "Final inspection and certification"
      ],
      delay: 200
    },
    {
      title: "Advanced Construction Technology",
      description: "Utilization of cutting-edge construction technologies and methodologies to enhance efficiency, accuracy, and project outcomes.",
      items: [
        "Building Information Modeling (BIM)",
        "Project management software",
        "Advanced equipment and machinery",
        "Sustainable building technologies"
      ],
      delay: 300
    },
    {
      title: "Safety Management Protocols",
      description: "Comprehensive safety programs designed to protect workers, clients, and the public while maintaining project efficiency and compliance.",
      items: [
        "OSHA compliance programs",
        "Regular safety training",
        "Site safety inspections",
        "Emergency response planning"
      ],
      delay: 400
    }
  ];

  return (
    <section id="features-cards" className="features-cards section">
      <div className="container">
        <div className="row gy-4">
          {features.map((feature, index) => (
            <div key={index} className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={feature.delay}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <ul className="list-unstyled">
                {feature.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <i className="bi bi-check2"></i> 
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesCards;