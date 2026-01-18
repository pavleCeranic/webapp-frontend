const bagIcon = new URL('../images/bi_bag.svg', import.meta.url);
const logo = new URL('../images/image-10.png', import.meta.url);
const profile = new URL('../images/gg_menu-profile.svg', import.meta.url);
const search = new URL('../images/search.svg', import.meta.url);
const hamburger = new URL('../images/hamburgerMenu.svg', import.meta.url);

export function HeadingMobile() {
	return `
		<div class="headingMobile" id="headingMobile">
			<img src="${hamburger}" alt="">
			<img src="${search}" alt="">
			<div style=" display: flex; flex-grow: 2; justify-content: center;"><img style="height: 49px; width: 62px;"src="${logo}" alt=""></div>
			<img src="${profile}" alt="">
			<img src="${bagIcon}" alt="">
		</div>
    `;
}