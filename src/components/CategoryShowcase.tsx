import collectionBanner from "@/assets/collection-banner.jpg";

const CategoryShowcase = () => {
  const categories = [
    {
      title: "Wedding Collection",
      description: "Exquisite bridal sarees for your special day",
      color: "from-primary to-primary-glow",
    },
    {
      title: "Silk Sarees",
      description: "Pure silk sarees with traditional craftsmanship",
      color: "from-accent to-secondary",
    },
    {
      title: "Designer Sarees", 
      description: "Contemporary designs meets classic elegance",
      color: "from-muted-foreground to-foreground",
    },
  ];

  return (
    <section className="py-16 bg-gradient-elegant">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative animate-fade-in">
            <div className="relative overflow-hidden rounded-2xl shadow-luxury">
              <img
                src={collectionBanner}
                alt="Saree Collection"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent"></div>
              
              {/* Floating Badge */}
              <div className="absolute top-6 right-6 bg-accent text-accent-foreground px-4 py-2 rounded-full font-medium animate-glow">
                Premium Quality
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div>
              <h2 className="font-elegant text-4xl md:text-5xl font-bold text-foreground mb-4">
                Explore Our
                <span className="block text-primary">Collections</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Each saree tells a story of heritage, crafted with precision and passion by master artisans.
              </p>
            </div>

            <div className="space-y-6">
              {categories.map((category, index) => (
                <div 
                  key={category.title}
                  className="group cursor-pointer"
                  style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                >
                  <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-card transition-all duration-300 hover:shadow-soft">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center text-white font-bold text-lg`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {category.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {category.description}
                      </p>
                    </div>
                    <div className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      →
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-gradient-primary text-primary-foreground px-8 py-4 rounded-xl font-medium hover:shadow-luxury transition-all duration-300 hover:-translate-y-1">
              Browse All Categories
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;