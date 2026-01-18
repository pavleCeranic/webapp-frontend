const prodImg = new URL('../images/image-3-1.png', import.meta.url);
const featureImg = new URL('../images/feature-icon.svg', import.meta.url);
const arrow = new URL('../images/arrow.svg', import.meta.url);
const minusImg = new URL('../images/minusImg.png', import.meta.url);
const plusImg = new URL('../images/plusImg.png', import.meta.url);


export function Product() {

    return `
    <div class="productpage">
		<div class="navigationPathinline"><img style="width: 15px; margin-right: 5px;" src="${arrow}"> All products / Haircare /
			Restorative hair mask</div>
		<img class="prodImg" src="${prodImg}" alt="">
		<div class="productDetails">
			<div class="navigationPath"><img src="${arrow}"> All products / Haircare /
				Restorative hair mask</div>
			<h1 class="productTitle">Restorative Hair mask</h1>
			<h4 class="quote">Nutrishment in a Bottle</h4>
			<span class="separator"></span>
			<p class="productDescription">Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, vel non!
				Itaque ipsum cumque sint! Quo nobis deserunt, nemo quibusdam incidunt praesentium laborum est?</p>
			<div class="productFeatures">
				<div class="productFeature">
					<img src="${featureImg}" alt="">
					<h4 style="margin-left: 9px; line-height: 18px;">100% organic</h4>
				</div>
				<div class="productFeature">
					<img src="${featureImg}" alt="">
					<h4 style="margin-left: 9px; line-height: 18px;">100% organic</h4>
				</div>
				<div class="productFeature">
					<img src="${featureImg}" alt="">
					<h4 style="margin-left: 9px; line-height: 18px;">100% organic</h4>
				</div>
				<div class="productFeature">
					<img src="${featureImg}" alt="">
					<h4 style="margin-left: 9px; line-height: 18px;">100% organic</h4>
				</div>
			</div>
			<span class="separator"></span>
			<div>
				<div style="margin-top: 28px;">
					<input type="radio" id="buyOnce" name="drone" value="buyOnce" checked />
					<label for="buyOnce">Buy Once | $38</label>
				</div>

				<div style="margin-top: 28px; margin-bottom: 53px;">
					<input type="radio" id="Subscribe" name="drone" value="Subscribe" />
					<label for="Subscribe">Subscribe (SAVE 20%) | $30</label>
				</div>
			</div>
			<div class="cartAction">
				<div class="quantityBtn">
					<button style="border: none; background-color: transparent;">-</button>
					<span>1</span>
					<button style="border: none; background-color: transparent;">+</button>
				</div>
				<button id="addToCart" class="addtocartBtn">ADD to Cart</button>
			</div>
		</div>
		<div class="additionalProdDesc">
			<div class="additionalSegmentExpand">
				<div style="display: flex; width: 100%; padding: 26px 0 10px 0; justify-content: space-between; font-size: 20;">
					<h4 style="text-transform: capitalize;">Ingredients</h4>
					<button class="expandAdditionalSegment"><img src="${minusImg}" alt=""></button>
				</div>
				<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi provident quibusdam quidem ut, est
					natus ea, atque eius, aliquid omnis iste dolorum reiciendis facere eum nam excepturi enim eligendi
					maxime.</p>
			</div>
            <span class="separator"></span>
			<div class="additionalSegmentExpand">
                <div style="display: flex; width: 100%; justify-content: space-between; font-size: 20;">
					<h4 style="text-transform: capitalize">Ingredients</h4>
					<button class="expandAdditionalSegment"><img src="${plusImg}" alt=""></button>
				</div>
            </div>
             <span class="separator"></span>
			<div class="additionalSegmentExpand">
                <div style="display: flex; width: 100%; margin-bottom: 71px; justify-content: space-between; font-size: 20;">
					<h4 style="text-transform: capitalize">Ingredients</h4>
					<button class="expandAdditionalSegment"><img src="${plusImg}" alt=""></button>
				</div>
            </div>
		</div>
	</div>
    `;
}