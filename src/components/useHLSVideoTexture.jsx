import * as THREE from 'three'
import { useEffect, useRef, useLayoutEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { suspend, preload, clear } from 'suspend-react'
import Hls from 'hls.js'

export function useHLSVideoTexture(src, props) {
  const { unsuspend, start, crossOrigin, muted, loop, hls, ...rest } = {
    unsuspend: 'loadedmetadata',
    crossOrigin: 'Anonymous',
    muted: true,
    loop: false,
    start: true,
    playsInline: true,
    hls: {},
    ...props
  }
  const videoRef = useRef()
  const gl = useThree((state) => state.gl)

  const texture = suspend(
    () =>
      new Promise((res, rej) => {
        const video = Object.assign(document.createElement('video'), {
          src: (typeof src === 'string' && src) || undefined,
          srcObject: (src instanceof MediaStream && src) || undefined,
          crossOrigin,
          loop,
          muted,
          ...rest
        })
        videoRef.current = video

        // hlsjs extension
        if (typeof src === 'string') {
          //   createHLSBinding()
          // }
          // hls.js is not supported on platforms that do not have Media Source Extensions (MSE) enabled.
          // When the browser has built-in HLS support (check using `canPlayType`), we can provide an HLS manifest (i.e. .m3u8 URL) directly to the video element through the `src` property.
          // This is using the built-in support of the plain video element, without using hls.js
        }

        const texture = new THREE.VideoTexture(video)
        if ('colorSpace' in texture) texture.colorSpace = gl.outputColorSpace
        else texture.encoding = gl.outputEncoding

        video.addEventListener(unsuspend, () => res(texture))
      }),
    [src]
  )

  useEffect(() => {
    console.log('source: ', src)
    if (typeof src === 'string') {
      const url = new URL(src, window.location.href)
      console.log(url)
      if (url.pathname.endsWith('.m3u8') && Hls.isSupported()) {
        var video = videoRef.current
        const _hls = new Hls({ ...hls })
        _hls.attachMedia(video)
        _hls.loadSource(src)
      }
    }
  }, [texture, src])

  useEffect(() => {
    start && texture.image.play()
  }, [texture, start])

  return texture
}
