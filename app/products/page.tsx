// app/products/page.tsx
import ProductCard from "@/app/components/ProductCard";

async function getProducts() {
  const res = await fetch("http://localhost:3000/api/products", { cache: "no-store" });
  return res.json();
}

export default async function Products() {
  const products = await getProducts();

  return (
    <section className="min-h-screen bg-gray-50 py-10 px-6">
      <h1 className="text-4xl font-bold text-center mb-10">Our Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {products.map((p: any) => (
          <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} image={p.image} />
        ))}
      </div>
    </section>
  );
}
