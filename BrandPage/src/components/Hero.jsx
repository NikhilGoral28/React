const HeroSection = () => {
    return (
        <main className="hero container">
            <div className="hero-content">
                <h1>YOUR FEET DESERVE THE BEST</h1>
                <p>Discover the latest in Nike footwear and elevate your style and performance with every step.</p>

                <div className="hero-btn">
                    <button >Shop Now</button>
                    <button className="secondary-btn">Category</button>
                </div>
                <div className="shopping">
                    <p>Also Available on</p>

                    <div className="Brand-logo">
                        <img src="https://img.icons8.com/ios-filled/50/000000/amazon.png" alt="Amazon Logo" />
                        <img src="https://img.icons8.com/ios-filled/50/000000/walmart.png" alt="Walmart Logo" />

                    </div>
                </div>
            </div>
            <div className="hero-img">
                <img src="/images/hero1.png" alt="Hero Image" width= "500"/>
            </div>
        </main>

    );
};
export default HeroSection;