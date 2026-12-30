import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { getReservationsByUser, cancelReservation } from "../../services/ReservationService";
import "./Reservations.css";
import { toast } from "react-toastify";

function Reservations() {

  const [reservations, setReservations] = useState([]);
  
  const loadReservations = async () => {

    try {

        const token = localStorage.getItem("token");

        const decodedToken = jwtDecode(token);

        const userId = decodedToken.userId;


        const response = await getReservationsByUser(userId);

        setReservations(response.data);


    } catch(error) {

        console.error(error);

    }

};

const handleCancel = async (reservationId) => {

    try {

        await cancelReservation(reservationId);

        setReservations((prevReservations) =>
            prevReservations.filter(
                (reservation) =>
                    reservation.reservationId !== reservationId
            )
        );

        toast.success("Reservation cancelled successfully!");

    } catch(error){

        console.error(error);

        toast.error(
            error.response?.data?.message ||
            "Unable to cancel reservation."
        );

    }

};

useEffect(() => {

    loadReservations();

}, []);

  return (
    <>

      <section className="reservation-page">

        <h1>My Reservations</h1>

        <p className="reservation-subtitle">
          Every reserved book is a promise of a new journey.
        </p>

        <div className="reservation-container">
          {reservations.length > 0 ? (

          reservations.map((reservation) => (
            <div 
 className="reservation-card" 
 key={reservation.reservationId}
>

<h2>{reservation.book.title}</h2>

<p>
<strong>Reserved On:</strong> {reservation.reservationDate}
</p>

<p>
<strong>Status:</strong> {reservation.status}
</p>

{
reservation.status === "PENDING" ? (

<button
    onClick={() => handleCancel(reservation.reservationId)}
>
    Cancel Reservation
</button>

) : (

<span>
    Cancelled
</span>

)
}

</div>
          ))):(
            <div className="empty-state">
                <h2>No Reservations 📖</h2>
                <p>You haven't reserved any books yet.</p>
            </div>
          )}

        </div>

      </section>

    </>
  );
}

export default Reservations;