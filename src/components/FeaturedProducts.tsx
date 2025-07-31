import ProductCard from "./ProductCard";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";

const FeaturedProducts = () => {
  const products = [
    {
      id: "1",
      name: "Royal Pink Silk Saree",
      price: 4999,
      originalPrice: 7999,
      image: product1,
      isSale: true,
    },
    {
      id: "2",
      name: "Premium Blue Zari Saree",
      price: 8999,
      image: product2,
      isNew: true,
    },
    {
      id: "3",
      name: "Golden Embroidered Saree",
      price: 12999,
      originalPrice: 15999,
      image: product1,
      isSale: true,
    },
    {
      id: "4",
      name: "Traditional Maroon Saree",
      price: 6499,
      image: product2,
      isNew: true,
    },
    {
      id: "5",
      name: "Elegant Cream Silk Saree",
      price: 5999,
      originalPrice: 8999,
      image: product1,
      isSale: true,
    },
    {
      id: "6",
      name: "Designer Wedding Saree",
      price: 18999,
      image: product2,
      isNew: true,
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="font-elegant text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Collection
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Handpicked sarees that embody grace, tradition, and contemporary elegance
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-primary text-primary-foreground px-8 py-4 rounded-xl font-medium hover:shadow-luxury transition-all duration-300 hover:-translate-y-1">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;