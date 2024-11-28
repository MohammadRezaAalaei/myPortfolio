import { useProgress } from "@react-three/drei"
import { useEffect } from "react"

export const LoadingScreen = (props) => {
    const {progress, total, loaded, item} = useProgress()
    const {isLoaded, setIsLoaded} = props

    useEffect(() => {
        if (progress === 100) {
            setIsLoaded(true)
        }
    }, [progress, total, loaded, item])
    return (
        <div className={`fixed top-0 left-0 w-full h-full z-50 transition-opacity duration-1000 pointer-events-none flex items-center justify-center bg-indigo-50 ${isLoaded? "opacity-0": "opacity-100"}`}>
            <div className="text-4xl md:text-6xl font-bold text-indigo-900 relative">
                <div className="absolute left-0 top-0 overflow-hidden truncate text-clip transition-all text-center duration-500" style={{width: `${progress}%`}}>
                    Welcome to my portfolio
                </div >
                <div className="opacity-40">
                    Welcome to my portfolio
                </div>
            </div>
        </div>
    )
}