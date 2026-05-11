const CardSvg = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 624"
      preserveAspectRatio="none"
      className={className}
      fill="none"
    >
      <path
        d="M0.5 62.218C0.5 21.665 40.342 -7.51 79.691 2.47C133.868 16.21 205.805 30.934 263.007 30.157C315.825 29.44 381.619 15.626 432.31 2.632C471.644 -7.451 511.5 21.694 511.5 62.259V563.157C511.5 596.018 484.861 622.657 452 622.657H60C27.139 622.657 0.5 596.018 0.5 563.157V62.218Z"
        fill="rgba(255,255,255,0.05)"
        stroke="url(#cardGradient)"
      />

      <defs>
        <linearGradient
          id="cardGradient"
          x1="32.5"
          y1="25.157"
          x2="459.5"
          y2="609.157"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="white" />
          <stop offset="1" stopColor="rgba(255,255,255,0.15)" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default CardSvg;