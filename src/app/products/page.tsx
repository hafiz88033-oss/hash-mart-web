"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";

type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        
        const productsList: Product[] = [];
        querySnapshot.forEach((doc) => {
          productsList.push({ id: doc.id, ...doc.data() } as Product);
        });
        
        setProducts(productsList);
      } catch (error) {
        console.error("Error fetching products: ", error);
        // Fallback generic fetch without order if indexing is missing
        try {
            const fbSnapshot = await getDocs(collection(db, "products"));
            const fbList: Product[] = [];
            fbSnapshot.forEach((doc) => {
              fbList.push({ id: doc.id, ...doc.data() } as Product);
            });
            setProducts(fbList);
        } catch(fallbackErr) {
            console.error("Fallback error: ", fallbackErr);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Our Products</h1>
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.length > 0 ? (
              products.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden border border-gray-100 flex flex-col">
                  <div className="h-48 bg-gray-200 relative overflow-hidden">
                    {product.imageUrl ? (
                      <img 
                        src={product.imageUrl} 
                        alt={product.name} 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No Image
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex flex-col flex-grow">
                    <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider mb-1">
                      {product.category || 'Product'}
                    </p>
                    <h2 className="text-lg font-bold text-gray-900 mb-2">{product.name || 'Unnamed Product'}</h2>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-4 flex-grow">
                      {product.description || 'No description available.'}
                    </p>
                    <div className="mt-auto">
                      <span className="text-xl font-bold text-gray-900">
                        Rs {product.price || 0}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500 text-lg">No products found.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
