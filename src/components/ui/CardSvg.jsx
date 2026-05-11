const CardSvg = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
  >
    <foreignObject width={542} height={653.157} x={-15} y={-15}>
      <div
        xmlns="http://www.w3.org/1999/xhtml"
        style={{
          backdropFilter: "blur(7.5px)",
          clipPath: "url(#a)",
          height: "100%",
          width: "100%",
        }}
      />
    </foreignObject>
    <path
      fill="#fff"
      fillOpacity={0.05}
      stroke="url(#b)"
      d="M.5 62.218C.5 21.665 40.342-7.51 79.691 2.47c54.177 13.74 126.114 28.464 183.316 27.687 52.818-.717 118.612-14.531 169.303-27.525 39.334-10.083 79.19 19.062 79.19 59.627v500.898c0 32.861-26.639 59.5-59.5 59.5H60c-32.86 0-59.5-26.639-59.5-59.5V62.217Z"
      data-figma-bg-blur-radius={15}
    />
    <defs>
      <linearGradient
        id="b"
        x1={32.5}
        x2={459.5}
        y1={25.157}
        y2={609.157}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#fff" />
        <stop offset={1} />
      </linearGradient>
      <clipPath id="a" transform="translate(15 15)">
        <path d="M.5 62.218C.5 21.665 40.342-7.51 79.691 2.47c54.177 13.74 126.114 28.464 183.316 27.687 52.818-.717 118.612-14.531 169.303-27.525 39.334-10.083 79.19 19.062 79.19 59.627v500.898c0 32.861-26.639 59.5-59.5 59.5H60c-32.86 0-59.5-26.639-59.5-59.5V62.217Z" />
      </clipPath>
    </defs>
  </svg>
)
export default CardSvg
