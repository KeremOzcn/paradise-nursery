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

const categories = [
  {
    name: 'Easy-care foliage',
    plants: [
      { id: 'snake-plant', name: 'Snake Plant', image: snakePlant, priceCents: 2400, description: 'Upright, striped leaves. Let the soil dry between waterings.' },
      { id: 'zz-plant', name: 'ZZ Plant', image: zzPlant, priceCents: 2800, description: 'Glossy leaves on arching stems. Tolerates a room with less light.' },
    ],
  },
  {
    name: 'Sun-loving succulents',
    plants: [
      { id: 'aloe-vera', name: 'Aloe Vera', image: aloe, priceCents: 1800, description: 'A sculptural rosette that likes a bright window and fast-draining soil.' },
      { id: 'zebra-haworthia', name: 'Zebra Haworthia', image: haworthia, priceCents: 1600, description: 'A small succulent with white bands. Give it bright, indirect light.' },
    ],
  },
  {
    name: 'Fragrant plants',
    plants: [
      { id: 'lavender', name: 'Lavender', image: lavender, priceCents: 2200, description: 'Fragrant purple flower spikes. Best in a sunny, airy spot.' },
      { id: 'rosemary', name: 'Rosemary', image: rosemary, priceCents: 1950, description: 'An aromatic herb for a sunny kitchen window.' },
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
