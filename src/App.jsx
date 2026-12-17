import { useEffect, useSyncExternalStore } from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import './App.css';

function subscribeToRoute(listener) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}

function getRoute() {
  return window.location.hash;
}

export default function App() {
  const route = useSyncExternalStore(subscribeToRoute, getRoute);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  if (route === '#plants' || route === '#cart') {
    return <ProductList isCart={route === '#cart'} />;
  }

  return (
    <main>
      <section className="landing" aria-labelledby="landing-title">
        <div className="landing-copy">
          <p className="eyebrow">Indoor plant shop</p>
          <h1 id="landing-title">Paradise<br />Nursery</h1>
          <p className="landing-description">Find the right plant for the light, space, and time you have.</p>
          <a className="button button-light" href="#plants">Get Started <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <AboutUs />
    </main>
  );
}
