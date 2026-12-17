import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartCount, selectCartItems } from './CartSlice.jsx';
import { formatPrice } from './currency.js';
import CartItem from './CartItem.jsx';
import snakePlant from './assets/snake-plant.webp';
import zzPlant from './assets/zz-plant.webp';
import aloe from './assets/aloe-vera.webp';
import haworthia from './assets/zebra-haworthia.webp';
import lavender from './assets/lavender.webp';
import rosemary from './assets/rosemary.webp';
import castIron from './assets/cast-iron-plant.webp';
import pothos from './assets/golden-pothos.webp';
import philodendron from './assets/heartleaf-philodendron.webp';
import evergreen from './assets/chinese-evergreen.webp';
import jade from './assets/jade-plant.webp';
import echeveria from './assets/echeveria.webp';
import moonCactus from './assets/moon-cactus.webp';
import burrosTail from './assets/burros-tail.webp';
import spearmint from './assets/spearmint.webp';
import basil from './assets/sweet-basil.webp';
import lemonBalm from './assets/lemon-balm.webp';
import geranium from './assets/scented-geranium.webp';

const categories = [
  {
    name: 'Easy-care foliage',
    plants: [
      { id: 'snake-plant', name: 'Snake Plant', image: snakePlant, priceCents: 2400, description: 'Upright, striped leaves. Let the soil dry between waterings.' },
      { id: 'zz-plant', name: 'ZZ Plant', image: zzPlant, priceCents: 2800, description: 'Glossy leaves on arching stems. Tolerates a room with less light.' },
      { id: 'cast-iron-plant', name: 'Cast Iron Plant', image: castIron, priceCents: 2900, description: 'Broad upright leaves for a spot out of direct sun.' },
      { id: 'golden-pothos', name: 'Golden Pothos', image: pothos, priceCents: 2050, description: 'Trailing vines with gold-flecked leaves. Hang it near a bright window.' },
      { id: 'heartleaf-philodendron', name: 'Heartleaf Philodendron', image: philodendron, priceCents: 2300, description: 'Heart-shaped leaves cascade over the pot. Water when the surface dries.' },
      { id: 'chinese-evergreen', name: 'Chinese Evergreen', image: evergreen, priceCents: 2650, description: 'Silver-patterned foliage. Keep it in indirect light away from cold drafts.' },
    ],
  },
  {
    name: 'Sun-loving succulents',
    plants: [
      { id: 'aloe-vera', name: 'Aloe Vera', image: aloe, priceCents: 1800, description: 'A sculptural rosette that likes a bright window and fast-draining soil.' },
      { id: 'zebra-haworthia', name: 'Zebra Haworthia', image: haworthia, priceCents: 1600, description: 'A small succulent with white bands. Give it bright, indirect light.' },
      { id: 'jade-plant', name: 'Jade Plant', image: jade, priceCents: 2200, description: 'A branching succulent with plump oval leaves that appreciates a bright window.' },
      { id: 'echeveria', name: 'Echeveria', image: echeveria, priceCents: 1550, description: 'A neat rosette of blue-green leaves. Let its potting mix dry before watering.' },
      { id: 'moon-cactus', name: 'Moon Cactus', image: moonCactus, priceCents: 1850, description: 'A colorful grafted cactus for bright, filtered light.' },
      { id: 'burros-tail', name: 'Burro’s Tail', image: burrosTail, priceCents: 2150, description: 'Trailing stems with bead-like leaves. Put it in a bright spot with room to hang.' },
    ],
  },
  {
    name: 'Fragrant plants',
    plants: [
      { id: 'lavender', name: 'Lavender', image: lavender, priceCents: 2200, description: 'Fragrant purple flower spikes. Best in a sunny, airy spot.' },
      { id: 'rosemary', name: 'Rosemary', image: rosemary, priceCents: 1950, description: 'An aromatic herb for a sunny kitchen window.' },
      { id: 'spearmint', name: 'Spearmint', image: spearmint, priceCents: 1350, description: 'Fresh-smelling serrated leaves. Give the soil consistent moisture.' },
      { id: 'sweet-basil', name: 'Sweet Basil', image: basil, priceCents: 1450, description: 'Soft, fragrant leaves. Place it in a warm, sunny window.' },
      { id: 'lemon-balm', name: 'Lemon Balm', image: lemonBalm, priceCents: 1500, description: 'Crinkled leaves with a lemon scent. Likes bright light and evenly moist soil.' },
      { id: 'scented-geranium', name: 'Rose-Scented Geranium', image: geranium, priceCents: 2450, description: 'Rose-scented foliage and small pink flowers. Give it plenty of light.' },
    ],
  },
];

function ShopHeader({ isCart }) {
  const count = useSelector(selectCartCount);

  return (
    <header className="shop-header">
      <div className="header-inner content-width">
        <a className="wordmark" href="#home">Paradise Nursery</a>
        <nav aria-label="Shop navigation">
          <a href="#home">Home</a>
          <a href="#plants" aria-current={isCart ? undefined : 'page'}>Plants</a>
          <a href="#cart" className="cart-link" aria-current={isCart ? 'page' : undefined}>
            <span className="cart-icon" aria-hidden="true" />
            Cart
            <span className="cart-count" aria-live="polite" aria-atomic="true">
              {count}<span className="sr-only"> {count === 1 ? 'item' : 'items'}</span>
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}

function Catalog() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);

  return (
    <main className="content-width shop-page">
      <div className="page-intro">
        <h1>Shop plants</h1>
        <p>Find a new favorite for your windowsill, desk, or shelf.</p>
      </div>
      {categories.map((category) => (
        <section className="category" key={category.name}>
          <h2>{category.name}</h2>
          <div className="plant-grid">
            {category.plants.map((plant) => {
              const inCart = items.some((item) => item.id === plant.id);
              return (
                <article className="plant-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} width="512" height="512" />
                  <div className="plant-details">
                    <div className="plant-title">
                      <h3>{plant.name}</h3>
                      <span>{formatPrice(plant.priceCents)}</span>
                    </div>
                    <p>{plant.description}</p>
                    <button className="button" type="button" disabled={inCart} onClick={() => dispatch(addItem(plant))}>
                      {inCart ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}

export default function ProductList({ isCart = false }) {
  return (
    <>
      <ShopHeader isCart={isCart} />
      {isCart ? <CartItem /> : <Catalog />}
    </>
  );
}

ShopHeader.propTypes = { isCart: PropTypes.bool.isRequired };
ProductList.propTypes = { isCart: PropTypes.bool };
