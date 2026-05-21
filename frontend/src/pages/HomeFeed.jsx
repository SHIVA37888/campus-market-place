import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom"; // Add import at the top
export default function HomeFeed() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:5000/api/products");
        setProducts(response.data);
      } catch (err) {
        setError("Failed to load marketplace listings.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-slate-400 text-lg animate-pulse">Loading amazing deals...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-400 my-10 bg-red-500/10 border border-red-500/20 p-4 rounded-xl max-w-md mx-auto">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-800 pb-6 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Campus Marketplace</h2>
          <p className="text-slate-400 text-sm mt-1">Find textbooks, electronics, cycles, and more from your college peers.</p>
        </div>
        <button className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-5 py-2.5 rounded-lg text-sm shadow-lg shadow-emerald-500/10 transition-all cursor-pointer whitespace-nowrap">
          + Post New Item
        </button>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-slate-900/40 border border-slate-800 border-dashed rounded-2xl">
          <p className="text-slate-500 text-lg">No items listed on the shelf yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((item) => (
            <ProductCard key={item._id} product={item} />
          ))}
        </div>
      )}
      <Link to="/post-item" className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-5 py-2.5 rounded-lg text-sm shadow-lg shadow-emerald-500/10 transition-all cursor-pointer whitespace-nowrap text-center">
  + Post New Item
</Link>
    </div>
   
  );
}