'use client'

import { useEffect, useState } from 'react'

export default function SparkCursor() {
  const [sparks, setSparks] = useState<{ id: number; x: number; y: number }[]>([])

  useEffect(() => {
    let sparkId = 0

    const handleMouseMove = (e: MouseEvent) => {
      const newSpark = {
        id: sparkId++,
        x: e.clientX,
        y: e.clientY,
      }
      setSparks((prev) => [...prev, newSpark])

      setTimeout(() => {
        setSparks((prev) => prev.filter((s) => s.id !== newSpark.id))
      }, 500)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      {sparks.map((spark) => (
        <div
          key={spark.id}
          className="spark-trail animate-spark-rise"
          style={{
            left: spark.x,
            top: spark.y,
          }}
        />
      ))}
    </>
  )
}
