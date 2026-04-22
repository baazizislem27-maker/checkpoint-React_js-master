import React from 'react'

function Menu() {
  return (
      <div class="container">
        
          <h1>Popular Recipes</h1>
        <div class="cards">
          <div class="card">
              <img src="https://tse3.mm.bing.net/th/id/OIP.qx-28-DOPZfivmqw9OGr0AHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Pasta"/>
                  <h2>Pasta</h2>
                  <p>Classic Italian pasta dish</p>
          </div>

          <div class="card">
              <img src="https://media.istockphoto.com/id/2148672887/photo/beef-patty-burger-with-vegetables-and-lettuce-on-white-background-file-contains-clipping-path.jpg?b=1&s=612x612&w=0&k=20&c=yK7_ljHNphAKQA1RxLkzovgXoaVoYOdPbdt31Ly3ayo=" alt="Burger"/>
                  <h2>Burger</h2>
                  <p>Juicy and flavorful</p>
          </div>

          <div class="card">
              <img src="https://www.thefreshcooky.com/wp-content/uploads/2023/06/healthy-mexican-salad-recipes-square-2.png" alt="Salad"/>
                  <h2>Salad</h2>
                  <p>Healthy and fresh</p>
          </div>
      </div>
      </div>

  )
}

export default Menu
