const bagIcon = new URL('../images/bi_bag.svg', import.meta.url);
const logo = new URL('../images/image-10.png', import.meta.url);
const profile = new URL('../images/gg_menu-profile.svg', import.meta.url);
const search = new URL('../images/search.svg', import.meta.url);

export function Heading() {
    return `<header class="heading">
        <img style="margin-right: 200px; width: 62px; height: 49px;" src="${logo}" alt="Icon">
        <nav class="nav-menu">
            <button>Shop</button>
            <button>Science</button>
            <button>Press</button>
            <button>Blogs</button>
            <button>Tutorial</button>
        </nav>
        <div class="header-actions">
            <button class="icon-button" aria-label="Search">
                <img src="${search}" alt="">
            </button>
            <button class="icon-button" aria-label="Shopping bag">
                <img src="${profile}" alt="">
            </button>
            <button id="cartIcon" class="icon-button" aria-label="Profile">
                <img src="${bagIcon}" alt="">
            </button>
        </div>
    </header>`;
}