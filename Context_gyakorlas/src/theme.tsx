
import { createContext, useState, type PropsWithChildren } from "react";
import { ProductList } from "./ProductList";


const defaultContextValue = {
    theme: 'Huf',
    toggleTheme() {}
}

export const ThemeContext = createContext(defaultContextValue)


export function ThemeProvider(props: PropsWithChildren) {
    const [ theme, setTheme ] = useState('Huf');

    const contextValue = {
        theme,
        toggleTheme() {
            setTheme(theme === 'Huf' ? 'Euro' : 'Huf')
        }
    }

    return <>
        <ThemeContext value={contextValue}>
            {props.children}
        </ThemeContext>
         <ProductList />
    </>
}

