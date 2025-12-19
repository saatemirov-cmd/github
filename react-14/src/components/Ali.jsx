// import React from 'react'
// import './ali.css'
// import surot from '../assets/Audi.avif'

// function Ali() {
//     return (
//         <div className='basket'>
//             <div className='block'>
//                 <img src={surot} alt="" />
//                 <button className='btn'>add to card</button>
//             </div>
//             <button className='btn1'>basket</button>
//         </div>
//     )
// }

// export default Ali




import React, { useState } from 'react'
import './ali.css'
import surot from '../assets/Audi.avif'

function Ali() {
  const [cart, setCart] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [animateBasket, setAnimateBasket] = useState(false)

  const handleAddToCart = () => {
    setCart([...cart, surot])

    // добавляем анимацию корзине
    setAnimateBasket(true)
    setTimeout(() => setAnimateBasket(false), 700)
  }

  // МОДАЛКА
  const handleBasketClick = () => {
    if (cart.length > 0) setShowModal(true)
  }

  // удаление
  const handleRemoveItem = (index) => {
    const updated = [...cart]
    updated.splice(index, 1)
    setCart(updated)
  }

  return (
    <div className='basket'>
      <div className='block'>
        <img src={surot} alt="audi" />
        <button className='btn' onClick={handleAddToCart}>add to card</button>
      </div>

      <button
        className={`btn1 ${animateBasket ? 'shake' : ''}`}
        onClick={handleBasketClick}
      >
        basket ({cart.length})
      </button>

      {/* МОДАЛКА */}
      {showModal && (
        <div className="modal" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-x" onClick={() => setShowModal(false)}>×</button>

            <h2>🛒 Корзина</h2>
            <div className="cart-list">
              {cart.length === 0 ? (
                <p>Корзина пуста</p>
              ) : (
                cart.map((img, i) => (
                  <div key={i} className="cart-item">
                    <img src={img} alt={`item-${i}`} />
                    <button className="delete" onClick={() => handleRemoveItem(i)}>Удалить</button>
                  </div>
                ))
              )}
            </div>

            <div className="actions">
              <button className="add" onClick={handleAddToCart}>Добавить ещё</button>
              <button className="close" onClick={() => setShowModal(false)}>Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Ali