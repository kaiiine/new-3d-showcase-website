export const calculateRoundedRectPath = (startPosition: number, RECT_WIDTH: number, RECT_HEIGHT: number, CORNER_RADIUS: number) => {
  const straightWidth = RECT_WIDTH - 2 * CORNER_RADIUS
  const straightHeight = RECT_HEIGHT - 2 * CORNER_RADIUS
  const cornerArc = (Math.PI * CORNER_RADIUS) / 2
  const totalPerimeter = 2 * straightWidth + 2 * straightHeight + 4 * cornerArc

  return Array.from({ length: 100 }, (_, i) => {
    const progress = (startPosition + i / 100) % 1
    const currentDist = progress * totalPerimeter
    
    let x = 0, y = 0
    
    if (currentDist < straightWidth) {
      x = -straightWidth / 2 + currentDist
      y = -RECT_HEIGHT / 2
    } else if (currentDist < straightWidth + cornerArc) {
      const t = (currentDist - straightWidth) / cornerArc
      const angle = t * Math.PI / 2
      x = straightWidth / 2 + CORNER_RADIUS * Math.sin(angle)
      y = -straightHeight / 2 - CORNER_RADIUS * Math.cos(angle)
    } else if (currentDist < straightWidth + cornerArc + straightHeight) {
      const t = currentDist - (straightWidth + cornerArc)
      x = RECT_WIDTH / 2
      y = -straightHeight / 2 + t
    } else if (currentDist < straightWidth + 2 * cornerArc + straightHeight) {
      const t = (currentDist - (straightWidth + cornerArc + straightHeight)) / cornerArc
      const angle = t * Math.PI / 2
      x = straightWidth / 2 + CORNER_RADIUS * Math.cos(angle)
      y = straightHeight / 2 + CORNER_RADIUS * Math.sin(angle)
    } else if (currentDist < 2 * straightWidth + 2 * cornerArc + straightHeight) {
      const t = currentDist - (straightWidth + 2 * cornerArc + straightHeight)
      x = straightWidth / 2 - t
      y = RECT_HEIGHT / 2
    } else if (currentDist < 2 * straightWidth + 3 * cornerArc + straightHeight) {
      const t = (currentDist - (2 * straightWidth + 2 * cornerArc + straightHeight)) / cornerArc
      const angle = t * Math.PI / 2
      x = -straightWidth / 2 - CORNER_RADIUS * Math.sin(angle)
      y = straightHeight / 2 + CORNER_RADIUS * Math.cos(angle)
    } else if (currentDist < 2 * straightWidth + 3 * cornerArc + 2 * straightHeight) {
      const t = currentDist - (2 * straightWidth + 3 * cornerArc + straightHeight)
      x = -RECT_WIDTH / 2
      y = straightHeight / 2 - t
    } else {
      const t = (currentDist - (2 * straightWidth + 3 * cornerArc + 2 * straightHeight)) / cornerArc
      const angle = t * Math.PI / 2
      x = -straightWidth / 2 - CORNER_RADIUS * Math.cos(angle)
      y = -straightHeight / 2 - CORNER_RADIUS * Math.sin(angle)
    }
    
    return { x, y }
  })
}