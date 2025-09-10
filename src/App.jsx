import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    registerNumber: "",
    introducedBy: "",
    inam: "",
    name: "",
    city: "",
    dob: "",
    time: "",
    star: "",
    raasiText: "",
    height: "",
    color: "",
    laknam: "",
    education: "",
    work: "",
    monthlyIncome: "",
    birthOrder: "",
    youngerBrother: "",
    youngerSister: "",
    elderBrother: "",
    elderSister: "",
    fatherName: "",
    fatherOccupation: "",
    motherName: "",
    motherOccupation: "",
    expectation: "",
    address: "",
    photo: null,
    raasi: Array(12).fill(""),
    navamsa: Array(12).fill(""),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePhotoChange = (e) => {
    setFormData({ ...formData, photo: e.target.files[0] });
  };

  const handleRaasiChange = (index, value) => {
    const newRaasi = [...formData.raasi];
    newRaasi[index] = value;
    setFormData({ ...formData, raasi: newRaasi });
  };

  const handleNavamsaChange = (index, value) => {
    const newNavamsa = [...formData.navamsa];
    newNavamsa[index] = value;
    setFormData({ ...formData, navamsa: newNavamsa });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (key === "raasi" || key === "navamsa") {
        data.append(key, JSON.stringify(formData[key]));
      } else {
        data.append(key, formData[key]);
      }
    });
    // const response = await fetch("/generate-pdf", {
    //   method: "POST",
    //   body: data,
    // });
    const response = await fetch("http://localhost:3000/generate-pdf", {
      method: "POST",
      body: data,
    });

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "filled_profile.pdf";
    a.click();
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Matrimony Profile Form</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        {/* Text inputs for all fields */}
        {Object.keys(formData)
          .filter((key) => !["photo", "raasi", "navamsa"].includes(key))
          .map((key) => (
            <input
              key={key}
              type="text"
              name={key}
              placeholder={key}
              value={formData[key]}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          ))}
        {/* Photo upload */}
        <input
          type="file"
          accept="image/*"
          onChange={handlePhotoChange}
          className="w-full p-2 border rounded"
        />
        {/* Raasi boxes */}
        <div>
          <h2>Raasi (12 boxes)</h2>
          <div className="grid grid-cols-4 gap-2">
            {formData.raasi.map((val, i) => (
              <input
                key={i}
                type="text"
                placeholder={`Raasi ${i + 1}`}
                value={val}
                onChange={(e) => handleRaasiChange(i, e.target.value)}
                className="p-2 border rounded"
              />
            ))}
          </div>
        </div>
        {/* Navamsa boxes */}
        <div>
          <h2>Navamsa (12 boxes)</h2>
          <div className="grid grid-cols-4 gap-2">
            {formData.navamsa.map((val, i) => (
              <input
                key={i}
                type="text"
                placeholder={`Navamsa ${i + 1}`}
                value={val}
                onChange={(e) => handleNavamsaChange(i, e.target.value)}
                className="p-2 border rounded"
              />
            ))}
          </div>
        </div>
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Generate PDF
        </button>
      </form>
    </div>
  );
}

export default App;
