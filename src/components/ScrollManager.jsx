import { useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import gsap from "gsap";
export const ScrollManager = (props) => {
    const {section, onSectionChange, setIsAnimating} = props;
    const data = useScroll()
    const lastScroll = useRef(0)
    const isAnimating = useRef(false)
    data.fill.classList.add("top-0")
    data.fill.classList.add("absolute")
    useEffect(() => {
        gsap.to(data.el, {
            duration: 1,
            scrollTop: section * data.el.clientHeight,
            onStart: () => {
                setIsAnimating(true)
                isAnimating.current = true
            },
            onComplete: () => {
                setIsAnimating(false)
                isAnimating.current = false
            }
        })
    }, [section])

    useFrame(() => {
        if (isAnimating.current) {
            lastScroll.current = data.scroll.current
            return 
        }
        const curSection = Math.floor(data.scroll.current * data.pages)

        const direction = data.scroll.current - lastScroll.current

        if (direction > 0){

            if (curSection === 0 ) {
                onSectionChange(1);
            }
            if (data.scroll.current > 1.01 / (data.pages-1))
            {
                onSectionChange(2);
            }
            
            if (data.scroll.current > 2.01 / (data.pages-1))
            {   
                onSectionChange(3);
            }
        }

        if (direction < 0) {
            if (data.scroll.current < 2.99 / (data.pages-1))
            {
                onSectionChange(2);
            }
            if (data.scroll.current < 1.99 / (data.pages-1))
            {
                onSectionChange(1);
            }
            if (data.scroll.current < 0.99 / (data.pages-1))
            {
                onSectionChange(0);
            }
        }

        lastScroll.current = data.scroll.current
    })
    return null
}