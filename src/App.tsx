import useCart from "./hooks/useCart"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Guitar from "./components/Guitar"

const App = () => {
  const { 
    products,
    cart,
    addToCart,
    removeItem,
    increaseAmount,
    decreaseAmount,
    emptyCart,
    cartTotal,
    isEmpty
  } = useCart();

  return (
    <>
      <Header 
        cart={cart}
        removeItem={removeItem}
        increaseAmount={increaseAmount}
        decreaseAmount={decreaseAmount}
        emptyCart={emptyCart}
        cartTotal={cartTotal}
        isEmpty={isEmpty}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Our Collection</h2>

        <div className="row mt-5">
          { products.map(guitar => (
            <Guitar 
              key={guitar.id}
              guitar={guitar}
              addToCart={addToCart}
            />
          ))}
        </div>
      </main>

      <Footer />
    </>
  )
}

export default App