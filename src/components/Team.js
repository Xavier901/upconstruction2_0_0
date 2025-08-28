import React from 'react';
import team_1 from '../assets/img/team/team-1.jpg'
import team_2 from '../assets/img/team/team-2.jpg'
import team_3 from '../assets/img/team/team-3.jpg'
import team_4 from '../assets/img/team/team-4.jpg'
import team_5 from '../assets/img/team/team-5.jpg'
import team_6 from '../assets/img/team/team-6.jpg'


const Team = () => {
  const teamMembers = [
    {
      name: "Robert Johnson",
      position: "Chief Executive Officer",
      image: team_1 ,
      bio: "With over 30 years in the construction industry, Robert leads our company with vision and expertise in large-scale project management.",
      social: {
        twitter: "#",
        facebook: "#",
        instagram: "#",
        linkedin: "#"
      }
    },
    {
      name: "Sarah Williams",
      position: "Project Director",
      image: team_2,
      bio: "Sarah specializes in commercial construction projects and ensures every detail meets our exacting quality standards.",
      social: {
        twitter: "#",
        facebook: "#",
        instagram: "#",
        linkedin: "#"
      }
    },
    {
      name: "Michael Chen",
      position: "Chief Operations Officer",
      image: team_3,
      bio: "Michael oversees our daily operations, ensuring efficiency and excellence across all construction sites and departments.",
      social: {
        twitter: "#",
        facebook: "#",
        instagram: "#",
        linkedin: "#"
      }
    },
    {
      name: "Amanda Rodriguez",
      position: "Senior Architect",
      image: team_4,
      bio: "Amanda brings innovative design solutions that balance aesthetics, functionality, and sustainability in all our projects.",
      social: {
        twitter: "#",
        facebook: "#",
        instagram: "#",
        linkedin: "#"
      }
    },
    {
      name: "David Wilson",
      position: "Construction Manager",
      image: team_5,
      bio: "David ensures that every construction project is completed on schedule while maintaining the highest safety standards.",
      social: {
        twitter: "#",
        facebook: "#",
        instagram: "#",
        linkedin: "#"
      }
    },
    {
      name: "Jennifer Martinez",
      position: "Sustainability Specialist",
      image: team_6,
      bio: "Jennifer leads our green building initiatives, implementing sustainable practices across all our construction projects.",
      social: {
        twitter: "#",
        facebook: "#",
        instagram: "#",
        linkedin: "#"
      }
    }
  ];

  return (
    <section id="team" className="team section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Leadership Team</h2>
        <p>Meet the experienced professionals who lead our construction projects to success</p>
      </div>

      <div className="container">
        <div className="row gy-5">
          {teamMembers.map((member, index) => (
            <div key={index} className="col-lg-4 col-md-6 member" data-aos="fade-up" data-aos-delay={100 + (index * 100)}>
              <div className="member-img">
                <img src={member.image} className="img-fluid" alt={member.name} />
                <div className="social">
                  <a href={member.social.twitter}><i className="bi bi-twitter-x"></i></a>
                  <a href={member.social.facebook}><i className="bi bi-facebook"></i></a>
                  <a href={member.social.instagram}><i className="bi bi-instagram"></i></a>
                  <a href={member.social.linkedin}><i className="bi bi-linkedin"></i></a>
                </div>
              </div>
              <div className="member-info text-center">
                <h4>{member.name}</h4>
                <span>{member.position}</span>
                <p>{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;