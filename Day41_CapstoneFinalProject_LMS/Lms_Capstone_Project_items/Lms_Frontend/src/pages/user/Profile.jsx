import Navbar from "../../components/Navbar";
import "./Profile.css";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { getUserById } from "../../services/UserService";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {

    try {

        const token = localStorage.getItem("token");

        const decodedToken = jwtDecode(token);

        const userId = decodedToken.userId;


        const response = await getUserById(userId);

        setUser(response.data);


    } catch(error) {

        console.error(error);

    }

};

  return (
    <>

      <section className="profile-page">

        <h1>Library Membership</h1>

        <p className="profile-subtitle">
          Every reader carries a story. This is yours.
        </p>

        <div className="member-card">

          <div className="profile-avatar">
            👤
          </div>

          <h2>{user?.fullName}</h2>

          <p>Email: {user?.email}</p>

          <p>Role: {user?.role}</p>

          <div className="member-stats">

            <div>
              <h3>15</h3>
              <span>Books Borrowed</span>
            </div>

            <div>
              <h3>4</h3>
              <span>Reservations</span>
            </div>

            <div>
              <h3>12</h3>
              <span>Books Read</span>
            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default Profile;