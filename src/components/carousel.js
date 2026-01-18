const prodImage = new URL('../images/image6.png', import.meta.url);


export function Carousel(products) {
	return `
    <section class="carousel-section">
        <h2 class="carousel-title">You may also like</h2>
        <div class="carousel-container">
            <div class="carousel-track">

                <div class="carousel-item">
                    <div class="product-card">
                        <img src="${prodImage}" alt="Product 1">
                        <h3>Hand Pomade / Pommade Mains</h3>
                        <p class="desc">Nourishment for your hands</p>
                        <p class="price">159,00 KR</p>
                    </div>
                </div>

                <div class="carousel-item">
                    <div class="product-card">
                        <img src="${prodImage}" alt="Product 1">
                        <h3>Hand Pomade / Pommade Mains</h3>
                        <p class="desc">Nourishment for your hands</p>
                        <p class="price">159,00 KR</p>
                    </div>
                </div>

               <div class="carousel-item">
                    <div class="product-card">
                        <img src="${prodImage}" alt="Product 1">
                        <h3>Hand Pomade / Pommade Mains</h3>
                        <p class="desc">Nourishment for your hands</p>
                        <p class="price">159,00 KR</p>
                    </div>
                </div>

                <div class="carousel-item">
                    <div class="product-card">
                        <img src="${prodImage}" alt="Product 1">
                        <h3>Hand Pomade / Pommade Mains</h3>
                        <p class="desc">Nourishment for your hands</p>
                        <p class="price">159,00 KR</p>
                    </div>
                </div>

            </div>
        </div>
    </section>
    `;
}