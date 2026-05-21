import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-all shadow-lg flex flex-col h-full">
      {/* Product Image Placeholder */}
      <div className="h-48 bg-slate-950 flex items-center justify-center border-b border-slate-800 text-slate-700 relative">
        <span className="text-sm font-medium">No Image Uploaded</span>
        <span className="absolute top-3 right-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded text-xs font-semibold">
          {product.condition}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {product.category}
            </span>
            <span className="text-xl font-bold text-emerald-400">
              ₹{product.price}
            </span>
          </div>
          
          <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">
            {product.title}
          </h3>
          <p className="text-slate-400 text-sm line-clamp-2 mb-4">
            {product.description}
          </p>
        </div>

        {/* Seller Footer Info */}
        <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
          <span className="text-xs text-slate-500 truncate max-w-[150px]">
            Seller: <span className="text-slate-300 font-medium">{product.seller?.name || "Campus Peer"}</span>
          </span>
          
          {/* DYNAMIC LINK: Routes straight to this specific seller's chat room */}
          <Link 
            to={`/chat/${product.seller?._id}`}
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold px-3 py-1.5 rounded-md text-xs transition-colors cursor-pointer text-center"
          >
            Message
          </Link>
          <Link to={`/chat/${product.seller?._id}`} className="...">Message</Link>
        </div>
      </div>
    </div>
  );
}