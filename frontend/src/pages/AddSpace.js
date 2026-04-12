import { useState } from "react";
import API from "../api";

function AddSpace() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    price: "",
    purpose: ""
  });

  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(form).forEach(key => data.append(key, form[key]));
    data.append("image", image);

    await API.post("/spaces", data);

    alert("Space added!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Space</h2>

      <input placeholder="Title"
        onChange={(e) => setForm({...form, title: e.target.value})} />

      <input placeholder="Location"
        onChange={(e) => setForm({...form, location: e.target.value})} />

      <input placeholder="Price"
        onChange={(e) => setForm({...form, price: e.target.value})} />

      <input placeholder="Purpose"
        onChange={(e) => setForm({...form, purpose: e.target.value})} />

      <input type="file"
        onChange={(e) => setImage(e.target.files[0])} />

      <button type="submit">Add Space</button>
    </form>
  );
}

export default AddSpace;