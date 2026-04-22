import { useParams } from 'react-router'

const CampingSpotDetailPage = () => {
    const {campingSpotId} = useParams();

  return (
    <>
      <div>CampingSpotDetailPage</div>
        <p> {campingSpotId} </p>
    </>
  );
}

export default CampingSpotDetailPage