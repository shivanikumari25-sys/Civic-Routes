
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  MapPin,
  ImagePlus,
  X,
  UploadCloud,
  Send,
  AlertCircle,
  CheckCircle,
  ClipboardList,
} from "lucide-react";

import api from "../services/api";
import "./ReportIssue.css";

function ReportIssue() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    address: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload JPG, PNG or WEBP images only.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must not exceed 5 MB.");
      e.target.value = "";
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(null);
    setPreview("");

    const fileInput = document.getElementById("issue-image");

    if (fileInput) {
      fileInput.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value.trim());
      });

      if (image) {
        data.append("image", image);
      }

      await api.post("/issues", data);

      navigate("/my-issues");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to submit your issue. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="report-page">

      <div className="report-container">

        {/* Header */}
        <section className="report-header">
          <div className="report-header-icon">
            <ClipboardList size={32} />
          </div>

          <span className="report-label">
            CIVIC ROUTES
          </span>

          <h1>
            Report a Civic <span>Issue</span>
          </h1>

          <p>
            Help make your community better.
            Report problems in your area so the responsible
            team can take action.
          </p>
        </section>

        {/* Form Card */}
        <section className="report-card">

          <div className="report-card-heading">
            <div>
              <h2>Issue Information</h2>
              <p>
                Please provide accurate information below.
              </p>
            </div>

            <FileText size={25} />
          </div>

          {/* Error Message */}
          {error && (
            <div className="report-error">
              <AlertCircle size={19} />
              <p>{error}</p>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="report-form"
          >

            {/* Issue Title */}
            <div className="report-field">
              <label htmlFor="title">
                Issue Title <span>*</span>
              </label>

              <input
                id="title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Example: Large pothole near main road"
                maxLength={120}
                required
              />

              <small>
                Write a short and clear title.
              </small>
            </div>

            {/* Category */}
            <div className="report-field">
              <label htmlFor="category">
                Issue Category <span>*</span>
              </label>

              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select issue category</option>
                <option value="pothole">Pothole</option>
                <option value="garbage">Garbage</option>
                <option value="water-leakage">Water Leakage</option>
                <option value="streetlight">Streetlight</option>
                <option value="road-damage">Road Damage</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Description */}
            <div className="report-field">
              <label htmlFor="description">
                Issue Description <span>*</span>
              </label>

              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                maxLength={2000}
                placeholder="Describe the problem, how long it has existed and how it affects people..."
                required
              />

              <small>
                {formData.description.length}/2000 characters
              </small>
            </div>

            {/* Location */}
            <div className="report-field">
              <label htmlFor="address">
                Issue Location / Address <span>*</span>
              </label>

              <div className="report-input-icon">
                <MapPin size={19} />

                <input
                  id="address"
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete issue location"
                  maxLength={250}
                  required
                />
              </div>

              <small>
                Provide a nearby landmark or complete address.
              </small>
            </div>

            {/* Image Upload */}
            <div className="report-field">
              <label>
                Upload Issue Image
              </label>

              {!preview ? (
                <label
                  htmlFor="issue-image"
                  className="report-upload-area"
                >
                  <div className="upload-icon">
                    <UploadCloud size={32} />
                  </div>

                  <h3>
                    Click to upload an image
                  </h3>

                  <p>
                    JPG, PNG or WEBP (Maximum 5 MB)
                  </p>

                  <span className="upload-browse">
                    Browse Files
                  </span>

                  <input
                    id="issue-image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    hidden
                  />
                </label>
              ) : (
                <div className="report-image-preview">
                  <img
                    src={preview}
                    alt="Selected civic issue"
                  />

                  <button
                    type="button"
                    className="remove-image-button"
                    onClick={removeImage}
                    aria-label="Remove selected image"
                  >
                    <X size={18} />
                  </button>

                  <div className="image-preview-info">
                    <ImagePlus size={17} />
                    <span>{image?.name}</span>
                  </div>
                </div>
              )}

              <small>
                Upload a clear photo of the reported problem.
                Images are optional.
              </small>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="report-submit-button"
            >
              {loading ? (
                <>
                  <span className="report-spinner" />
                  Submitting Issue...
                </>
              ) : (
                <>
                  <Send size={19} />
                  Submit Complaint
                </>
              )}
            </button>

            <p className="report-required-note">
              <span>*</span> Required fields
            </p>

          </form>
        </section>

        {/* Information Footer */}
        <section className="report-info">
          <div className="report-info-icon">
            <CheckCircle size={23} />
          </div>

          <div>
            <h3>Your Report Makes a Difference!</h3>
            <p>
              Your complaint will be shared with the
              responsible team for review and action.
            </p>
          </div>
        </section>

      </div>
    </main>
  );
}

export default ReportIssue;
