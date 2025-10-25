import React from 'react';
import { useParams } from 'react-router-dom';

export default function Info({ products }) {
  const { id } = useParams();


  const filtered = products.find(item => String(item.id) === String(id));

  
  return (
    <div>
      <img src={filtered.image} alt={filtered.name} className="info-image" />
      <h1>{filtered.name}</h1>
      <p>{filtered.category}</p>
      <b>${filtered.price}</b>
      <p>Storage for your headphones <br />
Because large wireless headphones cannot fit in a wallet, you will need a dedicated storage solution to protect them from damage, dust, and moisture.  <br />
Hard-shell cases: For over-ear headphones, a hard-shell case provides the most robust protection, especially when traveling. Many premium headphones, such as the Sony WH-1000XM6, come with a protective case. You can also purchase a universal third-party <br />
Charging cases: For true wireless earbuds, the small charging case they come with is designed for storage and protection. It keeps the earbuds together, charges them, and protects them from dust and damage. <br />
Headphone stands or hooks: When not in use at home, a headphone stand is an excellent way to store over-ear headphones. It prevents the ear pads from getting crushed and keeps the headband in good shape. <br />
Soft pouches or desk drawers: For foldable headphones or more casual use, a soft pouch is a simple option to prevent dust buildup. However, for serious protection, a hard case is better.  <br />
Key steps for proper headphone care <br />
Keep them in a case: This is the most important step for both large headphones and earbuds. <br />
Avoid extreme temperatures: Storing headphones in a cool, dry place is crucial, as extreme heat or cold can damage the battery and other components. <br />
Handle with care: Treat your headphones gently and don't toss them into a bag with other hard objects, like your keys or coins. <br />
Clean regularly: Wipe down your headphones to remove dust, sweat, and other buildup that can affect sound quality and hygiene. 

<br /> <br /> <br />


Large, over-ear headphones: Many headphones described with terms like "mega bass" are large over-ear models that deliver powerful, deep sound. They are designed for an immersive, high-quality audio experience rather than portability. <br /> <br /> <br />

Portable speakers: Some companies use "mega" to describe portable wireless speakers, not headphones. For example, the G-Project G-MEGA Wireless Bluetooth Boombox Speaker is a rugged speaker with powerful bass, but it is not a set of headphones. <br /> <br /> <br />
Budget-friendly options: Some generic, off-brand headphones on marketplaces like Amazon or AliExpress are labeled "mega" and feature oversized drivers for powerful bass at a low price point.</p>

    </div>
  );
}
