import React, { useState } from "react";
import {
  User,
  Briefcase,
  FileText,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  ArrowLeft,
  Calendar,
  Download,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

// API base (uses Vite env if available)
const API_URL = "https://corexifybackend.onrender.com";

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "image/jpeg",
  "image/png",
];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const budgetOptions = [
  "Under ₹10,000",
  "₹10,000 - ₹25,000",
  "₹25,000 - ₹50,000",
  "₹50,000 - ₹1,00,000",
  "₹1,00,000 - ₹2,50,000",
  "₹2,50,000+",
];

const domainOptions = [
  "E-commerce",
  "Education",
  "Healthcare",
  "Finance",
  "Social Media",
  "Entertainment",
  "Real Estate",
  "Travel",
  "Food & Restaurant",
  "Other",
];

const projectTypeOptions = [
  "Website",
  "Web Application",
  "Mobile App (iOS)",
  "Mobile App (Android)",
  "Cross-Platform App",
  "Desktop Application",
  "E-commerce Platform",
  "CMS Development",
  "API Development",
  "Database Design",
  "UI/UX Design",
  "Other",
];

const COUNTRY_OPTIONS = ["India", "Other"];

const STATE_OPTIONS = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

const ProjectInquiry = () => {
  const [formData, setFormData] = useState({
    // Step 1
    name: "",
    email: "",
    phone: "",
    country: "India", // default India
    countryOther: "", // used if country === 'Other'
    company: "",
    state: "",
    city: "",

    // Step 2
    clientType: "",
    isFinalYearProject: "",
    domain: "",
    projectType: "",

    // Step 3
    startDate: "",
    timeline: "",
    budget: "",
    message: "",

    // Step 4
    files: [],
  });

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);

  // ---------------------------
  // Helpers
  // ---------------------------
  const isEmail = (val) => /^\S+@\S+\.\S+$/.test(String(val || "").trim());

  const isPhoneLikely = (val) => {
    const digits = String(val || "").replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15;
  };

  const validateStep = (s = step, data = formData) => {
    const e = {};

    if (s === 1) {
      if (!data.name.trim()) e.name = "Full name is required.";
      if (!isEmail(data.email)) e.email = "Enter a valid email address.";
      if (!isPhoneLikely(data.phone))
        e.phone = "Enter a valid phone (10–15 digits).";
      if (!data.country || data.country.trim() === "")
        e.country = "Country is required.";

      if (data.country === "Other" && !data.countryOther.trim()) {
        e.countryOther = "Please specify your country.";
      }

      // If country is India, require the state selection
      if (data.country === "India" && !data.state)
        e.state = "Please select a state.";
      // If country is Other, state can be free text but require it
      if (data.country === "Other" && !data.state.trim())
        e.state = "Please enter your state/region.";

      if (!data.city.trim()) e.city = "City is required.";
      // company optional
    }

    if (s === 2) {
      if (!data.clientType) e.clientType = "Please select your role.";
      if (data.clientType === "Student" && !data.isFinalYearProject) {
        e.isFinalYearProject = "Please specify if this is a final year project.";
      }
      if (!data.domain) e.domain = "Select a project domain.";
      if (!data.projectType) e.projectType = "Select a project type.";
    }

    if (s === 3) {
      if (!data.timeline.trim()) e.timeline = "Timeline is required.";
      if (!data.budget) e.budget = "Select a budget range.";
      if (!data.message.trim() || data.message.trim().length < 15) {
        e.message = "Please describe your project (at least 15 characters).";
      }
      // startDate optional
    }

    if (s === 4) {
      // Files optional; still show file errors produced earlier
    }

    return { valid: Object.keys(e).length === 0, e };
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };

      // Live-validate current step
      const { e: stepErrors } = validateStep(step, next);
      setErrors(stepErrors);
      return next;
    });
  };

  const filterFiles = (list) => {
    const added = [];
    const fileErrors = {};

    list.forEach((file) => {
      if (!ALLOWED_TYPES.includes(file.type)) {
        fileErrors.files =
          "Some files were skipped. Allowed: PDF, DOC/DOCX, XLS/XLSX, JPG, PNG.";
        return;
      }
      if (file.size > MAX_FILE_SIZE) {
        fileErrors.files = "Some files exceed 10MB limit and were skipped.";
        return;
      }
      added.push(file);
    });

    return { added, fileErrors };
  };

  const handleFileChange = (e) => {
    const incoming = Array.from(e.target.files || []);
    const { added, fileErrors } = filterFiles(incoming);

    setFormData((prev) => ({ ...prev, files: [...prev.files, ...added] }));
    setErrors((prev) => ({ ...prev, ...fileErrors }));
    // clear the input so same file can be re-selected if removed
    e.target.value = null;
  };

  const onDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const incoming = Array.from(e.dataTransfer.files || []);
    const { added, fileErrors } = filterFiles(incoming);
    setFormData((prev) => ({ ...prev, files: [...prev.files, ...added] }));
    setErrors((prev) => ({ ...prev, ...fileErrors }));
  };

  const removeFile = (index) => {
    setFormData((prev) => {
      const copy = [...prev.files];
      copy.splice(index, 1);
      return { ...prev, files: copy };
    });
  };

  const goNext = () => {
    const { valid, e } = validateStep(step, formData);
    setErrors(e);
    if (valid && step < 4) setStep((s) => s + 1);
  };

  const goPrev = () => setStep((s) => Math.max(1, s - 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { valid, e: last } = validateStep(4, formData);
    setErrors(last);
    if (!valid) return;

    setLoading(true);

    try {
      // Create FormData object to handle file uploads
      const submitData = new FormData();

      // Add all form fields to FormData except files
      Object.keys(formData).forEach((key) => {
        if (key === "files") return;
        const val = formData[key];
        if (Array.isArray(val) || typeof val === "object") {
          submitData.append(key, JSON.stringify(val));
        } else {
          submitData.append(key, val ?? "");
        }
      });

      // Add files to FormData
      formData.files.forEach((file) => {
        submitData.append("files", file);
      });

      const response = await fetch(`${API_URL}/api/project-inquiry`, {
        method: "POST",
        body: submitData,
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert("Error: " + (data.error || "Failed to submit project inquiry"));
      }
    } catch (error) {
      console.error("Error submitting project inquiry:", error);
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const stepValid = validateStep(step, formData).valid;

  // Progress percent: start 0% on step 1, 100% on step 4
  const progressPercent = Math.round(((step - 1) / (4 - 1)) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 text-white px-4 py-8 md:py-12 flex justify-center items-center">
      <div className="w-full max-w-4xl bg-gray-800/50 p-6 md:p-10 rounded-2xl shadow-xl border border-purple-500/20">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-400">Step {step} of 4</span>
            <span className="text-sm text-purple-400">
              {progressPercent}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            {/* STEP 1 */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex items-center mb-2">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-full mr-3">
                    <User size={24} />
                  </div>
                  <h2 className="text-2xl font-bold">Personal Information</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-gray-300">Full Name *</label>
                    <div className="flex items-center bg-gray-900 border border-purple-500/20 rounded-lg p-3">
                      <User className="text-purple-400 mr-2" size={20} />
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="flex-1 bg-gray-900 text-white placeholder-gray-400 focus:outline-none"
                        aria-invalid={!!errors.name}
                        aria-describedby="name-err"
                      />
                    </div>
                    {errors.name && (
                      <p
                        id="name-err"
                        className="text-red-400 text-sm"
                        aria-live="polite"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-300">Email Address *</label>
                    <div className="flex items-center bg-gray-900 border border-purple-500/20 rounded-lg p-3">
                      <Mail className="text-purple-400 mr-2" size={20} />
                      <input
                        type="email"
                        name="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="flex-1 bg-gray-900 text-white placeholder-gray-400 focus:outline-none"
                        aria-invalid={!!errors.email}
                        aria-describedby="email-err"
                      />
                    </div>
                    {errors.email && (
                      <p
                        id="email-err"
                        className="text-red-400 text-sm"
                        aria-live="polite"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-300">Phone Number *</label>
                    <div className="flex items-center bg-gray-900 border border-purple-500/20 rounded-lg p-3">
                      <Phone className="text-purple-400 mr-2" size={20} />
                      <input
                        type="tel"
                        name="phone"
                        inputMode="tel"
                        placeholder="+91 1234567890"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="flex-1 bg-gray-900 text-white placeholder-gray-400 focus:outline-none"
                        aria-invalid={!!errors.phone}
                        aria-describedby="phone-err"
                      />
                    </div>
                    {errors.phone && (
                      <p
                        id="phone-err"
                        className="text-red-400 text-sm"
                        aria-live="polite"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-300">Country *</label>
                    <div className="flex items-center bg-gray-900 border border-purple-500/20 rounded-lg p-3">
                      <MapPin className="text-purple-400 mr-2" size={20} />
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        required
                        className="flex-1 bg-gray-900 text-white appearance-none focus:outline-none"
                        aria-invalid={!!errors.country}
                        aria-describedby="country-err"
                      >
                        <option value="">Select country</option>
                        {COUNTRY_OPTIONS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.country && (
                      <p
                        id="country-err"
                        className="text-red-400 text-sm"
                        aria-live="polite"
                      >
                        {errors.country}
                      </p>
                    )}
                  </div>

                  {/* If country is Other, show a text input to enter country name */}
                  {formData.country === "Other" && (
                    <div className="space-y-2">
                      <label className="text-gray-300">Country Name *</label>
                      <div className="flex items-center bg-gray-900 border border-purple-500/20 rounded-lg p-3">
                        <MapPin className="text-purple-400 mr-2" size={20} />
                        <input
                          type="text"
                          name="countryOther"
                          placeholder="Your Country"
                          value={formData.countryOther}
                          onChange={handleChange}
                          required
                          className="flex-1 bg-gray-900 text-white placeholder-gray-400 focus:outline-none"
                          aria-invalid={!!errors.countryOther}
                          aria-describedby="countryOther-err"
                        />
                      </div>
                      {errors.countryOther && (
                        <p
                          id="countryOther-err"
                          className="text-red-400 text-sm"
                          aria-live="polite"
                        >
                          {errors.countryOther}
                        </p>
                      )}
                    </div>
                  )}

                  {/* State field: dropdown when India, text when Other */}
                  <div className="space-y-2">
                    <label className="text-gray-300">State *</label>
                    <div className="flex items-center bg-gray-900 border border-purple-500/20 rounded-lg p-3">
                      <MapPin className="text-purple-400 mr-2" size={20} />
                      {formData.country === "India" ? (
                        <select
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          required
                          className="flex-1 bg-gray-900 text-white appearance-none focus:outline-none"
                          aria-invalid={!!errors.state}
                          aria-describedby="state-err"
                        >
                          <option value="">Select state</option>
                          {STATE_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          name="state"
                          placeholder="Your state / region"
                          value={formData.state}
                          onChange={handleChange}
                          required
                          className="flex-1 bg-gray-900 text-white placeholder-gray-400 focus:outline-none"
                          aria-invalid={!!errors.state}
                          aria-describedby="state-err"
                        />
                      )}
                    </div>
                    {errors.state && (
                      <p
                        id="state-err"
                        className="text-red-400 text-sm"
                        aria-live="polite"
                      >
                        {errors.state}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-300">City *</label>
                    <div className="flex items-center bg-gray-900 border border-purple-500/20 rounded-lg p-3">
                      <MapPin className="text-purple-400 mr-2" size={20} />
                      <input
                        type="text"
                        name="city"
                        placeholder="Your City"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="flex-1 bg-gray-900 text-white placeholder-gray-400 focus:outline-none"
                        aria-invalid={!!errors.city}
                        aria-describedby="city-err"
                      />
                    </div>
                    {errors.city && (
                      <p
                        id="city-err"
                        className="text-red-400 text-sm"
                        aria-live="polite"
                      >
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-gray-300">
                      Company / Organization (optional)
                    </label>
                    <div className="flex items-center bg-gray-900 border border-purple-500/20 rounded-lg p-3">
                      <Briefcase className="text-purple-400 mr-2" size={20} />
                      <input
                        type="text"
                        name="company"
                        placeholder="Your Company"
                        value={formData.company}
                        onChange={handleChange}
                        className="flex-1 bg-gray-900 text-white placeholder-gray-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={!stepValid}
                    className={`px-6 py-3 rounded-lg font-medium transition-all ${
                      stepValid
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        : "bg-gray-700 cursor-not-allowed"
                    }`}
                  >
                    Next
                  </button>
                </div>
                <p className="text-gray-400 text-sm mt-3 text-center">
                  We respect your privacy. No spam, ever.
                </p>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="flex items-center mb-2">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-full mr-3">
                    <Briefcase size={24} />
                  </div>
                  <h2 className="text-2xl font-bold">
                    Client & Project Information
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-gray-300">You are a *</label>
                    <select
                      name="clientType"
                      value={formData.clientType}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-900 text-white border border-purple-500/20 rounded-lg p-3 focus:outline-none focus:border-purple-500 appearance-none"
                      aria-invalid={!!errors.clientType}
                    >
                      <option value="">Select your role</option>
                      <option value="Company">Company</option>
                      <option value="Business Person">Business Person</option>
                      <option value="Individual">Individual</option>
                      <option value="Student">Student</option>
                    </select>
                    {errors.clientType && (
                      <p className="text-red-400 text-sm" aria-live="polite">
                        {errors.clientType}
                      </p>
                    )}
                  </div>

                  {formData.clientType === "Student" && (
                    <div className="space-y-2">
                      <label className="text-gray-300">
                        Is this a final year project? *
                      </label>
                      <select
                        name="isFinalYearProject"
                        value={formData.isFinalYearProject}
                        onChange={handleChange}
                        required
                        className="w-full bg-gray-900 text-white border border-purple-500/20 rounded-lg p-3 focus:outline-none focus:border-purple-500 appearance-none"
                        aria-invalid={!!errors.isFinalYearProject}
                      >
                        <option value="">Select an option</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                      {errors.isFinalYearProject && (
                        <p className="text-red-400 text-sm" aria-live="polite">
                          {errors.isFinalYearProject}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-gray-300">Project Domain *</label>
                    <select
                      name="domain"
                      value={formData.domain}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-900 text-white border border-purple-500/20 rounded-lg p-3 focus:outline-none focus:border-purple-500 appearance-none"
                      aria-invalid={!!errors.domain}
                    >
                      <option value="">Select project domain</option>
                      {domainOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.domain && (
                      <p className="text-red-400 text-sm" aria-live="polite">
                        {errors.domain}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-300">Project Type *</label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-900 text-white border border-purple-500/20 rounded-lg p-3 focus:outline-none focus:border-purple-500 appearance-none"
                      aria-invalid={!!errors.projectType}
                    >
                      <option value="">Select project type</option>
                      {projectTypeOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p className="text-red-400 text-sm" aria-live="polite">
                        {errors.projectType}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex justify-between mt-6">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="flex items-center gap-2 px-6 py-3 bg-gray-700 rounded-lg font-medium hover:bg-gray-600 transition-all"
                  >
                    <ArrowLeft size={18} /> Back
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={!stepValid}
                    className={`px-6 py-3 rounded-lg font-medium transition-all ${
                      stepValid
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        : "bg-gray-700 cursor-not-allowed"
                    }`}
                  >
                    Next
                  </button>
                </div>
                <p className="text-gray-400 text-sm mt-3 text-center">
                  We respect your privacy. No spam, ever.
                </p>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="flex items-center mb-2">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-full mr-3">
                    <Clock size={24} />
                  </div>
                  <h2 className="text-2xl font-bold">Timeline & Budget</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-gray-300">Expected Start Date</label>
                    <div className="flex items-center bg-gray-900 border border-purple-500/20 rounded-lg p-3">
                      <Calendar className="text-purple-400 mr-2" size={20} />
                      <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        className="flex-1 bg-gray-900 text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-300">Project Timeline *</label>
                    <div className="flex items-center bg-gray-900 border border-purple-500/20 rounded-lg p-3">
                      <Clock className="text-purple-400 mr-2" size={20} />
                      <input
                        type="text"
                        name="timeline"
                        placeholder="e.g., 3 months"
                        value={formData.timeline}
                        onChange={handleChange}
                        required
                        className="flex-1 bg-gray-900 text-white placeholder-gray-400 focus:outline-none"
                        aria-invalid={!!errors.timeline}
                        aria-describedby="timeline-err"
                      />
                    </div>
                    {errors.timeline && (
                      <p
                        id="timeline-err"
                        className="text-red-400 text-sm"
                        aria-live="polite"
                      >
                        {errors.timeline}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-gray-300">Project Budget *</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-900 text-white border border-purple-500/20 rounded-lg p-3 focus:outline-none focus:border-purple-500 appearance-none"
                      aria-invalid={!!errors.budget}
                    >
                      <option value="">Select budget range</option>
                      {budgetOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.budget && (
                      <p className="text-red-400 text-sm" aria-live="polite">
                        {errors.budget}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2 mt-2">
                  <label className="text-gray-300">Project Description *</label>
                  <textarea
                    name="message"
                    placeholder="Describe your project in detail, including features, requirements, and any specific technologies you'd like to use..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    required
                    className="w-full bg-gray-900 text-white border border-purple-500/20 rounded-lg p-3 focus:outline-none focus:border-purple-500 placeholder-gray-400"
                    aria-invalid={!!errors.message}
                    aria-describedby="message-err"
                  />
                  {errors.message && (
                    <p
                      id="message-err"
                      className="text-red-400 text-sm"
                      aria-live="polite"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex justify-between mt-6">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="flex items-center gap-2 px-6 py-3 bg-gray-700 rounded-lg font-medium hover:bg-gray-600 transition-all"
                  >
                    <ArrowLeft size={18} /> Back
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={!stepValid}
                    className={`px-6 py-3 rounded-lg font-medium transition-all ${
                      stepValid
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        : "bg-gray-700 cursor-not-allowed"
                    }`}
                  >
                    Next
                  </button>
                </div>
                <p className="text-gray-400 text-sm mt-3 text-center">
                  We respect your privacy. No spam, ever.
                </p>
              </div>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="flex items-center mb-2">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-full mr-3">
                    <FileText size={24} />
                  </div>
                  <h2 className="text-2xl font-bold">Document Upload</h2>
                </div>

                <div className="space-y-3">
                  <p className="text-gray-300">
                    Upload documents that help describe your project (PDF, Word,
                    Excel, images).
                  </p>

                  <div
                    className={`border-2 border-dashed rounded-lg p-6 text-center ${
                      dragActive
                        ? "border-purple-400 bg-purple-500/10"
                        : "border-purple-500/30 bg-transparent"
                    }`}
                    onDragEnter={onDragEnter}
                    onDragOver={onDragOver}
                    onDragLeave={onDragLeave}
                    onDrop={onDrop}
                  >
                    <input
                      type="file"
                      id="file-upload"
                      multiple
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                      className="hidden"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <div className="flex flex-col items-center justify-center">
                        <Download className="text-purple-400 mb-3" size={40} />
                        <p className="text-gray-300 mb-1">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-gray-500 text-sm">
                          PDF, DOC, DOCX, XLS, XLSX, JPG, PNG (Max 10MB each)
                        </p>
                      </div>
                    </label>
                  </div>

                  {errors.files && (
                    <p className="text-yellow-400 text-sm" aria-live="polite">
                      {errors.files}
                    </p>
                  )}

                  {formData.files.length > 0 && (
                    <div className="mt-2">
                      <h3 className="text-lg font-medium mb-2">
                        Uploaded Files:
                      </h3>
                      <div className="space-y-2">
                        {formData.files.map((file, index) => (
                          <div
                            key={`${file.name}-${index}`}
                            className="flex items-center justify-between bg-gray-900 p-3 rounded-lg"
                          >
                            <div className="flex items-center">
                              <FileText
                                className="text-purple-400 mr-2"
                                size={18}
                              />
                              <span className="text-gray-300 truncate max-w-xs">
                                {file.name}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="text-red-400 hover:text-red-300"
                              aria-label={`Remove ${file.name}`}
                            >
                              <X size={18} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-between mt-6">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="flex items-center gap-2 px-6 py-3 bg-gray-700 rounded-lg font-medium hover:bg-gray-600 transition-all"
                  >
                    <ArrowLeft size={18} /> Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg font-medium hover:from-green-700 hover:to-blue-700 transition-all disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send size={18} /> Submit Project
                      </>
                    )}
                  </button>
                </div>
                <p className="text-gray-400 text-sm mt-3 text-center">
                  We respect your privacy. No spam, ever.
                </p>
              </div>
            )}
          </form>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <CheckCircle size={64} className="text-green-500 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Thank You! 🎉</h2>
            <p className="text-gray-300 mb-6 max-w-md" aria-live="polite">
              Your project inquiry has been received. We'll review your
              requirements and contact you within 24 hours.
            </p>
            <Link
              to="/"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all"
            >
              Back to Home
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectInquiry;
