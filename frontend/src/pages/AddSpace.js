import { useState, useEffect } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function AddSpace() {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    spaceType: "",
    location: "",
    available: true,
    price: "",
    image: null
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.spaceType) newErrors.spaceType = "Please select a space type";
    if (!form.location.trim()) newErrors.location = "Please enter a location";
    if (!form.price || form.price <= 0) newErrors.price = "Please enter a valid price";
    if (!form.image) newErrors.image = "Please upload an image";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);

    const data = new FormData();
    data.append("spaceType", form.spaceType);
    data.append("location", form.location);
    data.append("available", form.available);
    data.append("price", form.price);
    data.append("image", form.image);

    try {
      await API.post("/spaces", data);
      navigate("/spaces");
    } catch (err) {
      console.log(err);
      setErrors({ submit: "Failed to add space. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field, value) => {
    setForm({ ...form, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.backgroundPattern}></div>
      
      <Navbar />
      
      <div style={styles.formContainer}>
        <div style={{...styles.header, opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(-20px)'}}>
          <h1 style={styles.title}>List Your Space</h1>
          <p style={styles.subtitle}>Share your space with our community and earn passive income</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Space Type */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Space Type *</label>
            <select
              value={form.spaceType}
              onChange={(e) => handleInputChange("spaceType", e.target.value)}
              style={{...styles.select, borderColor: errors.spaceType ? '#ef4444' : '#e5e7eb'}}
            >
              <option value="">Select space type</option>
              <option value="Cultural space">Cultural Space</option>
              <option value="Work space">Work Space</option>
              <option value="Workshop">Workshop</option>
              <option value="Multipurpose">Multipurpose Space</option>
            </select>
            {errors.spaceType && <span style={styles.error}>{errors.spaceType}</span>}
          </div>

          {/* Location */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Full Address *</label>
            <textarea
              placeholder="Enter complete address (House No, Street, City, State, Pincode)"
              value={form.location}
              onChange={(e) => handleInputChange("location", e.target.value)}
              style={{...styles.textarea, borderColor: errors.location ? '#ef4444' : '#e5e7eb'}}
              rows="3"
            />
            {errors.location && <span style={styles.error}>{errors.location}</span>}
          </div>

          {/* Price */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Price per Hour (Rs) *</label>
            <input
              type="number"
              placeholder="Enter price per hour"
              value={form.price}
              onChange={(e) => handleInputChange("price", e.target.value)}
              style={{...styles.input, borderColor: errors.price ? '#ef4444' : '#e5e7eb'}}
              min="0"
              step="50"
            />
            {errors.price && <span style={styles.error}>{errors.price}</span>}
          </div>

          {/* Availability */}
          <div style={styles.formGroup}>
            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) => handleInputChange("available", e.target.checked)}
                style={styles.checkbox}
              />
              <span style={styles.checkboxText}>Available for booking</span>
            </label>
          </div>

          {/* Image Upload */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Space Image *</label>
            <div style={styles.fileUpload}>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleInputChange("image", e.target.files[0])}
                style={styles.fileInput}
                id="image-upload"
              />
              <label htmlFor="image-upload" style={styles.fileLabel}>
                <div style={styles.fileIcon}>Upload</div>
                <div>
                  <div style={styles.fileText}>
                    {form.image ? form.image.name : "Click to upload image"}
                  </div>
                  <div style={styles.fileSubtext}>PNG, JPG up to 10MB</div>
                </div>
              </label>
            </div>
            {errors.image && <span style={styles.error}>{errors.image}</span>}
          </div>

          {errors.submit && <div style={styles.submitError}>{errors.submit}</div>}

          <button
            type="submit"
            disabled={isSubmitting}
            style={{...styles.button, opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer'}}
          >
            {isSubmitting ? "Adding Space..." : "Add Space"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddSpace;

const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px 20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    position: "relative",
    overflow: "hidden"
  },
  backgroundPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
                     radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
    pointerEvents: "none"
  },
  formContainer: {
    maxWidth: "600px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1
  },
  header: {
    textAlign: "center",
    marginBottom: "40px",
    transition: "all 0.8s ease-out"
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "700",
    color: "#fff",
    marginBottom: "12px",
    background: "linear-gradient(135deg, #fff 0%, #f0f0f0 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text"
  },
  subtitle: {
    fontSize: "1.1rem",
    color: "rgba(255,255,255,0.9)",
    fontWeight: "400"
  },
  form: {
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "24px",
    padding: "40px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
    border: "1px solid rgba(255,255,255,0.2)"
  },
  formGroup: {
    marginBottom: "24px"
  },
  label: {
    display: "block",
    fontSize: "0.9rem",
    fontWeight: "600",
    color: "#374151",
    marginBottom: "8px"
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: "12px",
    fontSize: "1rem",
    transition: "all 0.3s ease",
    background: "#fff",
    outline: "none"
  },
  select: {
    width: "100%",
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: "12px",
    fontSize: "1rem",
    transition: "all 0.3s ease",
    background: "#fff",
    outline: "none",
    cursor: "pointer"
  },
  textarea: {
    width: "100%",
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: "12px",
    fontSize: "1rem",
    transition: "all 0.3s ease",
    background: "#fff",
    outline: "none",
    resize: "vertical",
    fontFamily: "inherit"
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
    padding: "8px 0"
  },
  checkbox: {
    width: "20px",
    height: "20px",
    marginRight: "12px",
    cursor: "pointer"
  },
  checkboxText: {
    fontSize: "1rem",
    color: "#374151",
    fontWeight: "500"
  },
  fileUpload: {
    position: "relative"
  },
  fileInput: {
    display: "none"
  },
  fileLabel: {
    display: "flex",
    alignItems: "center",
    padding: "20px",
    border: "2px dashed #d1d5db",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    background: "#f9fafb"
  },
  fileIcon: {
    fontSize: "2rem",
    marginRight: "16px",
    color: "#6b7280"
  },
  fileText: {
    fontSize: "0.95rem",
    color: "#374151",
    fontWeight: "500"
  },
  fileSubtext: {
    fontSize: "0.85rem",
    color: "#6b7280",
    marginTop: "4px"
  },
  error: {
    display: "block",
    color: "#ef4444",
    fontSize: "0.85rem",
    marginTop: "6px",
    fontWeight: "500"
  },
  submitError: {
    background: "#fef2f2",
    border: "1px solid #fecaca",
    color: "#dc2626",
    padding: "12px",
    borderRadius: "8px",
    fontSize: "0.9rem",
    marginBottom: "20px",
    textAlign: "center"
  },
  button: {
    width: "100%",
    padding: "14px 24px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: "8px"
  }
};