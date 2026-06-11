import { lazy, Suspense, useLayoutEffect, type ReactNode } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './hooks/ThemeProvider';
import { Layout } from './components/layout/Layout';
import { PageTransition } from './components/motion/PageTransition';

const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const Products = lazy(() => import('./pages/Products').then((m) => ({ default: m.Products })));
const CategoryDetail = lazy(() => import('./pages/CategoryDetail').then((m) => ({ default: m.CategoryDetail })));
const ProductDetail = lazy(() => import('./pages/ProductDetail').then((m) => ({ default: m.ProductDetail })));
const SmartClasses = lazy(() => import('./pages/SmartClasses').then((m) => ({ default: m.SmartClasses })));
const Solar = lazy(() => import('./pages/Solar').then((m) => ({ default: m.Solar })));
const Government = lazy(() => import('./pages/Government').then((m) => ({ default: m.Government })));
const Brands = lazy(() => import('./pages/Brands').then((m) => ({ default: m.Brands })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
    </div>
  );
}

function Page({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<PageLoader />}>
      <PageTransition>{children}</PageTransition>
    </Suspense>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <Page>
                <Home />
              </Page>
            }
          />
          <Route
            path="/products"
            element={
              <Page>
                <Products />
              </Page>
            }
          />
          <Route
            path="/products/:categoryId"
            element={
              <Page>
                <CategoryDetail />
              </Page>
            }
          />
          <Route
            path="/products/:categoryId/:slug"
            element={
              <Page>
                <ProductDetail />
              </Page>
            }
          />
          <Route
            path="/smart-classes"
            element={
              <Page>
                <SmartClasses />
              </Page>
            }
          />
          <Route
            path="/solar"
            element={
              <Page>
                <Solar />
              </Page>
            }
          />
          <Route
            path="/government"
            element={
              <Page>
                <Government />
              </Page>
            }
          />
          <Route
            path="/brands"
            element={
              <Page>
                <Brands />
              </Page>
            }
          />
          <Route
            path="/about"
            element={
              <Page>
                <About />
              </Page>
            }
          />
          <Route
            path="/contact"
            element={
              <Page>
                <Contact />
              </Page>
            }
          />
          <Route
            path="*"
            element={
              <Page>
                <NotFound />
              </Page>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AnimatedRoutes />
    </ThemeProvider>
  );
}

export default App;
