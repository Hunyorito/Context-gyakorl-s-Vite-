import { Header } from "./Header";
import { ProductList } from "./ProductList";
import { ThemeContext } from './theme'
import { useContext, useState } from 'react'


function App() {
  const theme = useContext(ThemeContext);
  return (
    <>
      <Header />
      <div className="container">
        <button onClick={theme.toggleTheme}>
          Valuta váltás (jelenlegi: {theme.theme})
      </button>
       
      </div>
    </>
  );
}
export default App;