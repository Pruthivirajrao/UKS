import { useContext, useEffect, useState } from "react"
import { MobileContext } from "./mobile-context"


export const useMobileCheck = ()=>{
    const serverSideMobile = useContext(MobileContext)
    const [isMobile,setIsMobile] = useState(serverSideMobile || false)

    useEffect(()=>{
        const checkIsMobile = ()=>{
            const isMobileViewPort = global.window.matchMedia("(max-width:641px)").matches
            setIsMobile(isMobileViewPort)
        }
        checkIsMobile()
        const handleResize = ()=>{
            checkIsMobile()
        }
        window.addEventListener("resize",handleResize)
        return ()=>window.removeEventListener("resize",handleResize)
    },[])
    return isMobile
}


export const getDeviceType = (userAgent: string = ""): "mobile" | "desktop" | "tablet" => {
  if (userAgent?.toLocaleLowerCase()?.includes("mobile")) {
    return "mobile"
  } else if (userAgent?.toLocaleLowerCase()?.includes("tablet")) {
    return "tablet"
  } else {
    return "desktop"
  }
}

export const getIsMobile = (userAgent: string = ""): boolean => {
  return getDeviceType(userAgent) === "mobile" ? true : false
}
