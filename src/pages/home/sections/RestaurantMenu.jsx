import React from 'react';
import './RestaurantMenu.css';

const menuItems = [
  {
    id: 1,
    name: 'Burst Tomato Pasta',
    price: '$11',
    desc: 'Lorem ipsum dolor sit amet',
    tag: 'NEW',
    image: 'https://picsum.photos/seed/pasta/150/150'
  },
  {
    id: 2,
    name: 'Chocolate Vanilla Cake',
    price: '$11',
    desc: 'Lorem ipsum dolor sit amet',
    tag: 'DESSERT SPECIAL',
    image: 'https://picsum.photos/seed/cake/150/150'
  },
  {
    id: 3,
    name: 'Tomato Margherita',
    price: '$12',
    desc: 'Lorem ipsum dolor sit amet',
    tag: 'POPULAR',
    image: 'https://picsum.photos/seed/pizza1/150/150'
  },
  {
    id: 4,
    name: 'Pepperoni Paradise Pie',
    price: '$13',
    desc: 'Lorem ipsum dolor sit amet',
    tag: 'TRENDING',
    image: 'https://picsum.photos/seed/pizza2/150/150'
  },
  {
    id: 5,
    name: 'Cheese Burger',
    price: '$10',
    desc: 'Lorem ipsum dolor sit amet',
    tag: 'NEW',
    image: 'https://picsum.photos/seed/burger/150/150'
  },
  {
    id: 6,
    name: 'Caprese Carnival Crust',
    price: '$15',
    desc: 'Lorem ipsum dolor sit amet',
    tag: 'NEW',
    image: 'https://picsum.photos/seed/pizza3/150/150'
  },
  {
    id: 7,
    name: 'Citrus Burst Delight',
    price: '$7',
    desc: 'Lorem ipsum dolor sit amet',
    tag: 'TRENDING',
    image: 'https://picsum.photos/seed/citrus/150/150'
  },
  {
    id: 8,
    name: 'Strawberry Cake',
    price: '$10',
    desc: 'Lorem ipsum dolor sit amet',
    tag: 'POPULAR',
    image: 'https://picsum.photos/seed/strawberry/150/150'
  },
  {
    id: 9,
    name: 'Truffle Tango Delight',
    price: '$15',
    desc: 'Lorem ipsum dolor sit amet',
    tag: 'CHEF\'S SPECIAL',
    image: 'https://picsum.photos/seed/truffle/150/150'
  },
  {
    id: 10,
    name: 'Chocolate Milkshake',
    price: '$6',
    desc: 'Lorem ipsum dolor sit amet',
    tag: 'MUST TRY',
    image: 'https://picsum.photos/seed/shake/150/150'
  }
];

const RestaurantMenu = () => {
  return (
    <section className="restaurant-menu-section">
      <div className="rm-watermark">RESTAURANT MENU</div>
      
      <div className="container relative">
        <div className="rm-header-container">
          <div className="facilities-ornament rm-ornament">
            <span className="ornament-line"></span>
            <span className="ornament-icon">⚜</span>
            <span className="ornament-line"></span>
          </div>
          <p className="rm-eyebrow">RESTAURANT MENU</p>
          <h2 className="rm-title">Discover Our Delightful Menu</h2>
        </div>

        <div className="rm-grid">
          {menuItems.map((item) => (
            <div className="rm-item" key={item.id}>
              <div className="rm-item-img-wrapper">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22150%22%20height%3D%22150%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23e0e0e0%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23999%22%20font-family%3D%22sans-serif%22%20font-size%3D%2214%22%3EFood%3C%2Ftext%3E%3C%2Fsvg%3E";
                  }}
                />
              </div>
              
              <div className="rm-item-details">
                <div className="rm-item-header">
                  <h4 className="rm-item-name">{item.name}</h4>
                  <div className="rm-item-dotted-line"></div>
                  <span className="rm-item-price">{item.price}</span>
                </div>
                
                <div className="rm-item-footer">
                  <p className="rm-item-desc">{item.desc}</p>
                  <span className="rm-item-tag">{item.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RestaurantMenu;
