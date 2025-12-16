
import { useContext } from "react";
import type { Product as ProductModel } from "./Products2";
import { ThemeContext } from './theme'


interface Props {
product: ProductModel;
}


const Product = ({ product }: Props) => {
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

return (
<div style={{ border: "1px solid #2b2020ff", padding: "1rem" }}>
<h3>{product.name}</h3>
<p>{product.description}</p>
<strong>{product.priceHuf * x} {theme}</strong>
</div>

);
};


export default Product;
