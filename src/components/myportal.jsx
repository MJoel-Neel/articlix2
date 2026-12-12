import { createPortal } from 'react-dom';

export function MyPortal({ children }) {
    return createPortal(
        children
        ,
        document.getElementById("portal")
    )
}