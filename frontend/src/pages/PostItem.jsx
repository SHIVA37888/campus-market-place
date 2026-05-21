import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function PostItem() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("textbooks"); // Matches backend enum perfectly
  const [condition, setCondition] = useState("Good");    // Matches backend enum perfectly
  const [description, setDescription] = useState("");
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title || !price || !description) {
      return setError("Please fill out all fields before publishing.");
    }

    try {
      setLoading(true);

      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const productData = {
        title,
        price: Number(price),
        category,          // Sent exactly as lowercase/plural ('textbooks', etc.)
        condition,         // Sent exactly as "New", "Good", or "Used"
        description,
        listingType: "sell", // MATCHES YOUR BACKEND ENUM EXACTLY (all lowercase!)
      };

      await axios.post("http://localhost:5000/api/products", productData, config);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to publish listing. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl mt-6">
      <h2 className="text-3xl font-bold text-white mb-2">Post an Item</h2>
      <p className="text-slate-400 text-sm mb-8">Fill in the specifications below to clear out your desk and find a campus buyer.</p>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm mb-6 text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Title */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-2">Item Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
              placeholder="e.g., Fundamentals of Programming / Cycle / Lab Coat"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Price (₹)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
              placeholder="₹ Amount"
            />
          </div>

          {/* Category Dropdown (Values match your schema enum array exactly) */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
            >
              <option value="textbooks">Textbooks</option>
              <option value="electronics">Electronics</option>
              <option value="cycles">Cycles</option>
            </select>
          </div>

          {/* Condition Options (Matches "New", "Good", "Used" exactly) */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-2">Item Condition</label>
            <div className="grid grid-cols-3 gap-3">
              {["New", "Good", "Used"].map((cond) => (
                <button
                  key={cond}
                  type="button"
                  onClick={() => setCondition(cond)}
                  className={`py-3 rounded-lg border text-sm font-medium transition-all cursor-pointer ${
                    condition === cond
                      ? "bg-emerald-500 border-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/10"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  {cond}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-2">Detailed Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors resize-none"
              placeholder="Mention semester usage, edition details, or pick-up locations on campus..."
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-800 text-slate-950 font-bold py-3.5 rounded-lg shadow-lg shadow-emerald-500/10 transition-all cursor-pointer mt-4"
        >
          {loading ? "Publishing to Shelf..." : "List Item on Marketplace"}
        </button>
      </form>
    </div>
  );
}