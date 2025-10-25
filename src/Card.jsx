import { Link } from 'react-router-dom';

export default function Card({ products }) {
  return (
    <div className='box'>
      {
        products.map((item) => {
          return (
            <div className='card' key={item.id}>
              
              <img src={item.image} alt={item.name} className="card-image" />
              
              <h1>{item.name}</h1>
              <p>{item.category}</p>
              
              <Link to={`/products/` + item.id}>
                <button>Info</button>
              </Link>
            </div>
          );
        })
      }
    </div>
  );
}