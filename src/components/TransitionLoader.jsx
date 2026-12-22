export default function TransitionLoader({ onComplete }) {
  const finishExit = (event) => {
    if (
      event.target === event.currentTarget &&
      event.animationName === 'transition-loader-exit'
    ) {
      onComplete()
    }
  }

  return (
    <div
      className="transition-loader"
      role="status"
      aria-label="Loading"
      onAnimationEnd={finishExit}
    >
      <div className="transition-loader__grid" aria-hidden="true" />
      <p className="transition-loader__name" aria-hidden="true">
        {'firanda.'.split('').map((letter, index) => (
          <span key={`${letter}-${index}`} style={{ '--letter-index': index }}>
            {letter}
          </span>
        ))}
      </p>
    </div>
  )
}
