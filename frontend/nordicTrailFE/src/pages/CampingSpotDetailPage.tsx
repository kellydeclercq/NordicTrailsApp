import { useParams } from 'react-router'
import { useAuthorization } from '../hooks/UseAuthorization';


const CampingSpotDetailPage = () => {
    const {campingSpotId} = useParams();
    const {user} = useAuthorization();

    //TODO get campingspot by id


    //button om te verwijderen
    //  {
    //    user?.id == campSpot.createdByUserId && (
    //      <button
    //        className="bg-red-600 w-[40vw] ml-2 mr-2 font-medium border-red-700 hover:bg-red-700 transition-colors duration-300 py-3 rounded-full block mx-auto mt-10"
    //        onClick={() =>
    //          alert("CampingSpot deleted! (not really, this is just a placeholder)")
    //        }
    //      >
    //        Delete
    //      </button>
    //    );
    //  }

  return (
    <>
      <div>CampingSpotDetailPage</div>
      <p> {campingSpotId} </p>

  
    </>
  );
}

export default CampingSpotDetailPage