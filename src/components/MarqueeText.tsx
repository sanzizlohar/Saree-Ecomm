const MarqueeText = () => {
  const messages = [
    "✨ GRAND SALE: UP TO 50% OFF ON PREMIUM SAREES",
    "🚚 FREE SHIPPING ON ORDERS ABOVE ₹2999",
    "🎁 SPECIAL WEDDING COLLECTION NOW AVAILABLE",
    "⭐ HANDCRAFTED WITH LOVE • AUTHENTIC DESIGNS",
  ];

  return (
    <div className="bg-primary text-primary-foreground py-3 overflow-hidden relative">
      <div className="animate-marquee whitespace-nowrap flex items-center">
        {[...Array(3)].map((_, index) => (
          <div key={index} className="flex items-center">
            {messages.map((message, i) => (
              <span key={i} className="mx-8 font-medium text-sm">
                {message}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeText;