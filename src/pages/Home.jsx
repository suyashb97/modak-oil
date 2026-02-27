import Hero from "../components/Hero";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {

  const preview = products.slice(0, 3);

  return (
    <>
      <Hero />

      <section className="container mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Products
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {preview.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;