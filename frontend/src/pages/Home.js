import { useEffect, useState } from "react";
import API from "../api";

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
    <div>
      <h2>Available Spaces</h2>

      {spaces.map((space) => (
        <div key={space._id}>
          <img
            src={`http://localhost:5000/uploads/${space.image}`}
            width="200"
          />
          <h3>{space.title}</h3>
          <p>{space.location}</p>
          <p>₹{space.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;