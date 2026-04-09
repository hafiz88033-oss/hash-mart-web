import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-gray-50">
      <main className="flex flex-col items-center space-y-6">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900">
          Welcome to Hash Mart
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          Your one-stop destination for the best products. Quality and speed delivered right to your doorstep.
        </p>
        
        <div className="flex gap-4 mt-8">
          <Link 
            href="/products" 
            className="rounded-full bg-blue-600 text-white px-8 py-3 font-semibold hover:bg-blue-700 transition"
          >
            Browse Products
          </Link>
          <Link 
            href="#" 
            className="rounded-full bg-white text-gray-900 border border-gray-300 px-8 py-3 font-semibold hover:bg-gray-50 transition"
          >
            Learn More
          </Link>
        </div>
      </main>
    </div>
  );
}
