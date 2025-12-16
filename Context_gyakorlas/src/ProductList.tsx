import { useContext, useState } from "react";

import type { Product as ProductModel } from "./Products2";
import Product from "./Product";
import { ThemeContext } from './theme'



export function ProductList(){

const [products] = useState<ProductModel[]>([
{
  name: "Laptop",
  description: "Erős laptop fejlesztőknek",
  priceHuf: 350000,
},
{
  name: "Eger",
  description: "Vezeték nélküli egér",
  priceHuf: 12000,

},
{
  name: "Billentyűzet",
  description: "Mechanikus billentyűzet",
  priceHuf: 45000,
},
{ 
  name: "Monitor",
  description: "27\" IPS monitor",
  priceHuf: 90000,
},
]);
const { theme } = useContext(ThemeContext);

  let x = 1;
  switch (theme) {
    case 'Huf':
      x = 1;
      break;
    case 'Euro':
      x = 0.0027;
      break;
    default:
      x = 1;
  }


const totalPrice = products.reduce((sum, p) => sum + p.priceHuf, 0);

return (
    <div>
    <h2>Termékek</h2>
    {products.map((product) => (
    <Product key={product.name} product={product} />
    ))}
      <hr/>
      <h3>Összesen: {totalPrice * x} {theme}</h3>
    </div>
    );
};


export default ProductList;