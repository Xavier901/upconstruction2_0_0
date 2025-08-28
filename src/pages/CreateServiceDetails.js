import React from 'react';
import { useParams } from 'react-router-dom';
import ServiceDetailsHeader from '../components/ServiceDetailsHeader';
import ServiceDetailsContent from '../components/ServiceDetailsContent';
// import ServicesList from './components/ServicesList';

const ServiceDetails = () => {
  const { id } = useParams();
  
  return (
    <div className="service-details-page">
      <ServiceDetailsHeader serviceId={id} />
      <main className="main">
        <ServiceDetailsContent serviceId={id} />
      </main>
    </div>
  );
};

export default ServiceDetails;