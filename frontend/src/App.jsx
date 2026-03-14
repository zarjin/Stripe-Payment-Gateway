import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [products, setProducts] = useState([]);

  const productData = async () => {
    const response = await axios.get("https://fakestoreapi.com/products");
    setProducts(response.data);
  };

  const handleCheckout = async (product) => {
    const response = await axios.post(
      "http://localhost:4000/payment/v1/checkout/sessions",
      {
        product,
      },
    );
    window.location.href = response.data.url;
  };

  useEffect(() => {
    productData();
  }, []);

  console.log(products);

  return (
    <div className="w-full h-screen">
      <div className="container mx-auto">
        <h1 className="text-center text-3xl font-semibold mb-10">
          Product List
        </h1>

        <div className="grid grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="border p-4 rounded shadow">
              <div className="h-40 flex justify-center">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full object-contain"
                />
              </div>

              <div className="mt-3 font-semibold">
                {product.title.slice(0, 40)}
              </div>

              <div className="text-green-600 font-bold mt-2">
                ${product.price}
              </div>

              <button
                onClick={() => handleCheckout(product)}
                className="w-full h-10 mt-3 font-semibold rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                Checkout
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
