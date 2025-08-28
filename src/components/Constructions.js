import React from 'react';

const Constructions = () => {
  const constructionItems = [
    {
      id: 1,
      image: "../assets/img/constructions-1.jpg",
      title: "Residential Construction",
      description: "We specialize in building custom homes, townhouses, and residential complexes with attention to detail and quality craftsmanship that exceeds expectations."
    },
    {
      id: 2,
      image: "../assets/img/constructions-2.jpg",
      title: "Commercial Projects",
      description: "From office buildings to retail spaces, our commercial construction expertise ensures functional, aesthetically pleasing spaces that support business success."
    },
    {
      id: 3,
      image: "assets/img/constructions-3.jpg",
      title: "Industrial Facilities",
      description: "We build robust industrial facilities designed for efficiency, safety, and productivity, meeting the specific needs of manufacturing and processing operations."
    },
    {
      id: 4,
      image: "assets/img/constructions-4.jpg",
      title: "Renovation & Remodeling",
      description: "Transform existing spaces with our renovation services, breathing new life into structures while maintaining their integrity and improving functionality."
    }
  ];

  return (
    <section id="constructions" className="constructions section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Our Construction Specialties</h2>
        <p>Expertise across all facets of construction with a commitment to quality and innovation</p>
      </div>

      <div className="container">
        <div className="row gy-4">
          {constructionItems.map((item) => (
            <div key={item.id} className="col-lg-6" data-aos="fade-up" data-aos-delay={item.id * 100}>
              <div className="card-item">
                <div className="row">
                  <div className="col-xl-5">
                    <div className="card-bg">
                      <img src={item.image} alt={item.title} />
                    </div>
                  </div>
                  <div className="col-xl-7 d-flex align-items-center">
                    <div className="card-body">
                      <h4 className="card-title">{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Constructions;