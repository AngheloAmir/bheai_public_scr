import { useEffect, useState } from "react"; 
  
const useScreenSize = () => { 
    const [width, setWidth] = useState(0); 
    const handleWindowSizeChange = () => { 
        setWidth(window.innerWidth); 
    }; 
  
    useEffect(() => { 
        handleWindowSizeChange(); 
        window.addEventListener("resize", handleWindowSizeChange); 
        return () => { 
            window.removeEventListener( 
                "resize", handleWindowSizeChange); 
        }; 
    }, []); 
  
    return {
        isMobile :width <= 639,
        width    :width
    } 
}; 
  
export default useScreenSize;
