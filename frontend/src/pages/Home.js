import { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

function Home() {
  const [spaces, setSpaces] = useState([]);

  useEffect(() => {
    fetchSpaces();
  }, []);

  const fetchSpaces = async () => {
    const res = await API.get("/spaces");
    setSpaces(res.data);
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Available Spaces</h2>

        <div className="grid">
          {spaces.map((space) => (
            <div className="card" key={space._id}>
              <img
                src={`http://localhost:5000/uploads/${space.image}`}
                style={{ width: "100%", borderRadius: "10px" }}
              />
              <h3>{space.title}</h3>
              <p>{space.location}</p>
              <p>₹{space.price}</p>
              <button>View Details</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;