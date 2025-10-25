
import { Route, Routes } from 'react-router-dom';
import './App.css'
import Card from './Card';
import Info from './Info';

function App() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 99.99,
      category: "Electronics",
      inStock: true,
      description: "Noise-cancelling over-ear headphones with Bluetooth 5.3 and 30-hour battery life.",
      rating: 4.7,
      image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSCZWWtsLCjpk2EOjuEGWuTdxxNMgICq2PfJMwYFd-UTYHg7ui_zJcDPXEstW7hQFvDyH8XieP82LbtFNx745NRaC5Wz2FcM1Lf8tvUfN5SS8BQ6RWFwC32vikGfim67sX1Ovu1MQ&usqp=CAc"
    },
    {
      id: 2,
      name: "Gaming Laptop",
      price: 1499.00,
      category: "Computers",
      inStock: false,
      description: "High-performance gaming laptop with RTX 4070 GPU, 16GB RAM, and 1TB SSD.",
      rating: 4.9,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRFCLHU5ETOL7xVgR8IvqRZhOsaWFvqdesQese3map5rOsSfTcWYZMaCIBge3NE_RUZiM65M8PFCWtltwolFod5jh0JHYwOauJf59X9FzJvXvgffoikzF2MsypFvvsfrZ05ykIWQKk&usqp=CAc"
    },
    {
      id: 3,
      name: "Smartwatch Pro",
      price: 299.99,
      category: "Wearables",
      inStock: true,
      description: "Advanced smartwatch with GPS, heart rate monitoring, and sleep tracking.",
      rating: 4.5,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRhKGL0r4m4unzU9rxhw-5P2djlas2qmmSgXNVNwtOd-K-n4yfkTUTWmOFRRNva034rshHY9sQ2vpKsJn1OFVbHsh3T671PCoczjYX2I1jHF6MrWDkKlk_69j1BdrZpEzx4auJA8LI&usqp=CAc"
    },
    {
      id: 4,
      name: "Bluetooth Speaker",
      price: 59.99,
      category: "Audio",
      inStock: true,
      description: "Portable waterproof Bluetooth speaker with deep bass and 12-hour playtime.",
      rating: 4.4,
      image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTxXu28NZnnZYutZ5l4n3mImcNJoAr9zIFtjvCTY4d5zbIuyeUq-tCxm2uUWIkdqU64cMTgzRuojZiw8CN8BOMluSdR0BJpmuP4jwfD_LewYo-GnRWA768h01wIz1LGd9i__wfDzA&usqp=CAc"
    },
    {
      id: 5,
      name: "4K Monitor",
      price: 399.00,
      category: "Computers",
      inStock: true,
      description: "27-inch 4K UHD monitor with HDR and adjustable stand for professional use.",
      rating: 4.6,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRukI0VitPd1607L7qevSaSEDS1paAGIBrPt2qdIG4R1Ni2QYWqvmQt4W6MIrNSyzpkdFhjkLLlK_GnHDxRO3othARHbgX5tf4kkZb1cgu-10QyaCJICM3m64Sh1taG9P0IBPMznYc&usqp=CAc"
    },
    {
      id: 6,
      name: "Ergonomic Office Chair",
      price: 189.50,
      category: "Furniture",
      inStock: true,
      description: "Mesh office chair with lumbar support and adjustable height.",
      rating: 4.3,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSd2clzVIPM7kpFmJsIu5ah4NVbl3UcikH3z5ZYi6ZiD74T-S_ti-CaYulZfWm2WW9cPvnK-LRkC12AvIx7HBR75-qA9v3EXqO2z3ntXbY4k5nBg0hrQ1-g3w&usqp=CAc"
    },
    {
      id: 7,
      name: "Running Shoes",
      price: 79.99,
      category: "Footwear",
      inStock: true,
      description: "Breathable lightweight running shoes designed for comfort and durability.",
      rating: 4.5,
      image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQBfttS5ljdHufbIH7SpZuIIE4W3Sp_RH2z3EZH6JSRoub18oKcIKLQiZ8YpEqoR1ag_KIGgJk47YKrpXjzy_KLVi6xEzdAuyTRt2KKMAsZ4JiOan0yVhrCb2kMYUFSx52jK89Lrw&usqp=CAc"
    },
    {
      id: 8,
      name: "Espresso Machine",
      price: 249.99,
      category: "Home Appliances",
      inStock: true,
      description: "Compact espresso machine with milk frother and 15-bar pressure pump.",
      rating: 4.8,
      image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQQJp_54c5kIpEvqI500O4kt_0IzZ6cU8AZGArnwDxerKrlUjhtneW2F3e9wD8Ji73-T7Pb9fSEdnsyuvRgqqfQd8y_y7Y6BFx0ak72a5CdF_e9sO8xS1_MHiVH&usqp=CAc"
    },
    {
      id: 9,
      name: "Wireless Mouse",
      price: 29.99,
      category: "Accessories",
      inStock: true,
      description: "Silent-click ergonomic wireless mouse with adjustable DPI and USB receiver.",
      rating: 4.2,
      image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRMk4v2JLZK0ejwp8dqi7MvlSQpj8QCCMjn_wQo6jfUN6ShfYVuMRZIIqPN3J-9XgGhHCO2AMaqjtxWCaEnUtJ6xJbwJygPODAeKpzYEPlHg0h1byV4exXjv_tLKQ&usqp=CAc"
    },
    {
      id: 10,
      name: "Yoga Mat",
      price: 25.00,
      category: "Fitness",
      inStock: true,
      description: "Non-slip yoga mat made from eco-friendly materials, ideal for all exercises.",
      rating: 4.6,
      image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUSEhIVFhUVFRUWEhUQEhUVFxIQFRUWFhUXFRUYHSggGBolHRUVITIhJSkrLi4uFx8zODMsNygtLisBCgoKDg0OGxAQGzYlICUtLTctLS0vLTUtLS0vLS0tLS0tLSsrLS0tLS4rLS0tLS0rLS0tLS0tLS0tLS0tLS0tLf/AABEIAOEA4QMBIgACEQEDEQH/xAAcAAEAAAcBAAAAAAAAAAAAAAAAAQIDBAUGBwj/xABMEAACAQMABAgGDwUHBQEAAAAAAQIDBBEFEiExBgcTQVFhcYEiMnKRobIUFSMzQlJUc5KUorHB0dJEYoLw8RZDg5Oz0+E0VWPD4yT/xAAaAQEAAwEBAQAAAAAAAAAAAAAAAQQFAgMG/8QAKBEBAAIBAwIGAgMBAAAAAAAAAAECAwQREhRREyExMjNBUoEiYXEF/9oADAMBAAIRAxEAPwDuIAAAAAAAAAAAAAAAAMRwh4RW9lBTrza1sqEYpylNrGdVdWVtexZNGvON6K96tJNdNWqo+iKl9560w5L+2HFsla+suoA5jY8btNtKtazivjUqkZ47pKP3m/aG0zQuqfKUJqUdz3pxlvxKL2xe3nIvivT3QVyVt6SyAAPN2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA5Zx277PsuP/AEHMKnT6Og6Lx9X8KTs9bOWrjCS37aByH2/edlNd8/8Ag1NNnpTFETKllxWteZiGYprHYde4m17lceXD1WcNoaaXPTx5Ms+ho7fxK14ToV5QkmuUhnqepua5t5OpzUvimKz2MWO1bxvDpAAMpdAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcg4/dEOt7Dm56sYutF7MvMlTa518RnKvaGmvhTz2x2/ZO18dPvVt87P1Gcql/R9Bq6TBS2OLTClnyWi20SxftLB7pST68P8Eda4iLV0leQbTzKhOOOdNVIvK5vFOcQ3m/cWNepSu6b2OlXVSg3zq4jB3FPu1KdYavBSuObRBgy2m20uwgAyl0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABzjjo96t/nZ+ozlMl/Q6tx0e82/wA7L1Gcqkv6m1o/ihn6j3ylhvN+4IVHC2jUitsdJWS2/BVWcaEsfw1Zec0GG83jRFbk9GyqvxaekLGpUfxaUK9GTk+pYI1vxSaf3uzAAxmgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYDA5zxze9W/wA7L1Gcrl/PUdV45V7lb/Oy9RnLJo2tH8UM/Ue+VGG86vxc6PhcWN1QqLMKrlCfkzpJPHXtOVQW07FxTL/89X5xepEjW/F+zT+9l+L+/nWsaSqPNWi529Z9Na3m6Un36ql3mxmn8GJOjpLSNq/FnKjeUl1VoalXHVr0vPI3AxmgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA57xwL3K3+dl6jOXVIHUuN/3q3+dl6jOYTj/PObWi+KGfqPet4QOwcVLXserjmqpfYichitp1fiovIcnUpa65TW11DPhcniMdbHRnYRrfi/Zp/eymkKWppm1qpe/WlzRm/mp0asM+eZtZgdPRSutHy255etBY6JWdxN56vcl6DPGM0AEMkQAAAAAAAAAAAAAAAAAAAAAAAAAAAAADkvH9pKpQp2c4pOPKVVNPc/Bhjsfjec5bT4W0WvCjUi+pRl6co7JxwQUvY0ZJOL5fKksp+9c3ecjvOCttLbHXh5MtncpJmhp65oxxNJ8uytlnHy2ss58JqXwYzfRlKPpy/uOmcSemHVq6k6bi5wr1actmpOEJ29PEXvcovX2/vvHOc5o8HaEHtUpP9+WzzRSNpsKlSyej9IwhJ0aVxXoXCpRb1KNRU98Y82JTa2b4x52NTGXhveTFOPltV2PT8XK60el8G4rVJdUI2dxTz9KrBd5mLq6hShKpUkoQim5Sm0oxit7be4xmjL6F1WlVp+FTox5OE8PFSpU1Z1HBvxopRprK53JcxzXjd046txGzjL3OilKqlulXktaKfTqxw+2XUVMOKcl+MPbJfhXdtN1xn2kZYpwq1V8aMYxi+zXab8xltBcNbW5kqacqdR+LCslHWfRFptN9WcnEqMCu3jc2nzNPDTW5o0Z0GPbynzVI1Nt/N6KBg+D+mYysaNxXnGGacXUnNqMdZeDJ5e7LWe8wWkOMy1i3GjCdb97ZTh3OXhP6ODNjFe07Vjdbm9YjeZbyDn1rxlOT8K1SXTGvrPHY6az5zcNDaZo3MdanLasa0ZbJQzuyvxWwm+HJTztBXJW3pLIgA8nYAAAAAAAAAYvTun7ezhr3FRQTeIrDlKb6IwW1/hzkxEzO0ImdmUBza642aWfcrWpLodWcaeevwdb0lKnxry57Nd1x/wDM9ulzfi8/Gp3dOBzmHGpDntZ/w1Yv70i4hxpW3Pb3C7FRa/1EOmy/ieNTu34Gl0+Muye+NaPbTi/VkyvDjF0c99Wa7bet+EGczgyfjLrxad22kJM1+hw10fL9qgvLUoeukXf9pLKS/wCst/rFP9Rxwt9wnlHdpHGjcKo6Gr/d8qpfx8nj1GaFVX8/kdS0xQsK7yru3b6ril+owFXgpQk8RuKL6o16efWL2n1Ph142hXy4uU7xLn8pbfw/A6xxa3MaFtydTOvOpKbSSxFNRST278Rzu58GIteB8IvPKUljndWGzvybVofR1CnvrUu6pB/ic6nU+JHGITixcJ3mWc0npWnQoVLiXiU4Sm+l6qykutvYutnnflp1ak6tTbOpKU5tfGk8vHVtx3HR+N7TMeSpWdKSfKS5SrqtNKEGtSLx0yxL/D6zndvE99Dj2rN5+3lqb7zxXMFghWZNFFtpGrqwlL4sZPvw8ekvTO0K8RvLEUNK1a7xUqSnCn4NGLfg06cdkVCK2J4xl73ztmSozNe0JHCZnaLOccbVh1ef5SzNpUNj4O6S9j16dXPgp6tTrpS2Sz2bJdsUatasy1vt3k3rFqzWURO07u5pkTAcCtIcrbRTeZU/c5Z3vVS1X9FrvyZ8+ftWazMS1KzvG4ADlIAAAAAHCOMy/dfSNVZ8Gio0YdGxKc2lzPXlJPyF0HcL65jSpzqy8WEZTl2RTb+483TqyqSlUn405SnPy5ycpelsvaCm95t2VtTbaIhCnErRRCKKiRrKSGCOCZojgCQYJsEGgJSDJmSsA2UKmOrzIqTZb1JAUK0V0LzItHRj0LzIuKjFKGWBWs7dJbFjqRlKUChQgXcEBHBhOEdXFJr4zS7vGfoRnJvYatwnqbYR6nLz7F9zOL+11T1U9ER2GWpGP0XHwTJ00dR5Q5n1X1uzJ21QxdFF/RJG7cBNIcncajfg1lq/4kcyg/NrLvR0hHFLeTWJReJRalF9EovKfnSOxaLvFWpQqr4cU8dD513PK7jJ12Pa/Luu6a+8cV0ACisgAAAADT+NPSHJWEoJ4lWlGkvJfhT+zFrvOMQib7xwX+tcUqCeynTc5eXUeF3pQ+0aLBGzoqcce/dn6i29/wDE0UTogkTItvFEJAiBDBBkxKwJSSROylNgSTZa1ZFapItakgJGXdtAtYLLMhRQFzTRXiUoMq5AlrPYafpqetWfViK7ks+ls2yszS5z1puXxpOXnbZxfs6p3ZmxWIovaRaWy8FF1SO3K+osvaTLGiXtJgZO3kb5xfX+ydu3u90h5L2TXnw/4mc+oSMxoe+5CtTq80ZeH829k/Q2+1I8NTj545h6Yr8bRLroIReSJhNIAAAgyJiuFOkPY9pXqrfGnLU+cl4MF9JomI3nZEzs4jwmvvZF5cVeaVWSjt/u6eKcGuhNQT7yxiinShhJLm2FZH0NK8axDLmd53RREIHSEUARAgSsmJZASSKFQqzZQqMChUZbtlWbKM3hN9CyBTq3kafXJ7kujrLKppirzSUV0RS+9ljObk23z/zgtKktpUyZpWK44ZqlpitzVH3qL9GDK2Wn03q1Uot7pRzqvtT2r+dxp2S+qPMdu/VT7+kUzTMJnHDbtI1dWEn+68drWw1ehHaivRvXK31XzSil5O1488fSQsY5ke8W5TEvGY4xszFJbEXFIopFWDPRwvaTLulIxsbqC+FnyU39xH22pR3t+eK++SImYhPGZZylIvqUsmu0dM0n8J+ZP1WzJ2V7CTxGSb6M7fovaN4k4y65wKv+VtopvMqT5OXTiPiP6Lj35M+c14C6R5O55Nvwa0dX/EjmUfRrLvR0kw9Tj4ZJhoYbcqogA8HqGgcb1/q0KVBb6lTWl5FNZ9aUPMb+cX4zr/lb6UFuowjTXRrNcpJr6SX8JZ0lOWWP6eOe21GqxROiVExts9MgQIgRREgADJJMmbKc2BTnItpyK1RlrJgSFOaymulYKhIwMA6bTa50/wA/z9Bb+xWzNXlvnalt6ugspwa37O1fmVr4o+3vW8qFK1S2va+j8xdP4K2t7+wqqLe77JNGhJbo47d5zw8todctvOUmFFKPe+3+WzJ6GoN5lzLne4x8aUVtm+5fiya60y9XUp7Eufo7F09b7kt53zinq5ms2ZK/0jGn1vo/46Ot92TC3OlZy6vS/SseZIsZNt5fpIFa+e1nrXHWqepVlLxpN+U2yTAInj6u0Gi5t7ypHdJ46H4S8z2FuTI6rvCJbjobhVUTjl+FBxlBvMtWUWmmueSTWXFtvGcN7j0voi/hcUadeHi1YRnHbnCks47Vu7jx/QTysdz6D0HxH6W5S1qW0t9CalBZ3Uq2ZJdSU1U7sDU1m1ItP0YpiLbOkgAoLCnWqqMXKTwopuT6IpZbPOt3dOrUnVlnNSc6jT5nOTljuzjuO0cY19yVhWxvqJUlj/yNRl9nWOIpmn/z6eU2U9VbziE6JkymmTZNFVThEmSKkBOMkuQAbKcidkGgLeaLdwZeuJK6YFjqkriX/JDkQMc4DkmZHkSOoBj/AGDB74rtWws7jR8ebPc/zMzMtK6ImIlMTMMHU0an8Jvt2lF6MfxjLyiUsHnOGk/TrxLMb7Vy6SHtZIyaZHlGR4FOyfFsxPtcyHsFmY5Ug5jwKdjxbMQrJlWnZGS1kTxkugmMNI+kTktKlb2iOr8RVvLlbup8FQoU/wCNOpNruUo+c5pbUalWcaVKDnUm9WnCG+cvwS3tvYltZ6J4DcHFYWsaGVKo2515r4daXjY6kkorqiitrclYpwj7e2npPLk2AAGSuta4f6GqXdnKnRw6kZRqQjJ4U3HOY55m03hvnwcJv51LdtXFvXotb+VoyS7pbmutM9NgsYdTbFG0ejyyYa3neXlZaeo7k231JfmV4aST3Uqz7KTf3HqIHv19+zz6arzF7MfNRrvsoTJ1cVHutbp9ltM9NAdffsnpqvM8alX5Jd/Van5FSPK/Jbr6pW/SelAR19+x01Hm6NOq/wBmuvqlf9BNyNX5NdfU7j9B6PA6/J2g6ajzkrSu91pdvssrj9A9hXPyK9+pXH6D0aB19+x01HnNWNz8hvfqVx+gn9rrr5FefUq/4xPRJDA6/J2g6ajzt7WXfyG8+qVfyHtTeP8AYbz6rU/I9FAdfk7QdNR5zloW8f7Dd/Vqn5FGWgr75Bd/V5HpIEdfk7QdNR5olwbv3u0fd/5DJXwT0h/2+5/y1+Z6ZA6/J2g6ajzOuBukn+wXHfGC++RP/YfSb/YK3npf7h6VA6/J/Seno81f2F0p8grfSo/7hPT4v9Ky2ewai8qpQS/1D0kCOuynT0ee7fiv0pLfQhD5yvTx9hyfoM3o7iduZNcvc0qa+EqMZVZdzlqpPr29h2kHNtZln7TGCkfTXuC3A61sIvkYt1JJKdao9apNdGd0Y/uxSRsIBWmZmd5e0RsAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/2Q=="
    }
  ];
  
  return (
    <>


      <Routes>
        <Route path='/' element={ <Card products={products} /> } />
        <Route path='/products/:id' element={ <Info products={products}/> } />
      </Routes>
    </>
  )
}

export default App
