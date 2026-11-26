import styled from 'styled-components';

const Divider = styled.svg`
  position: absolute;
  left: 0;
  width: 100%;
  height: clamp(40px, 6vw, 80px);
  z-index: 1;
  pointer-events: none;

  ${({ $position }) => $position === 'top' ? 'top: -1px;' : 'bottom: -1px;'}
`;

const SectionDivider = ({ position = 'top' }) => (
  <Divider
    $position={position}
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 1440 100"
    preserveAspectRatio="none"
  >
    <path
      fill="white"
      d={position === 'top'
        ? 'M0 0h1440v48c-180 30-310 25-480 5s-320-30-480-5S170 78 0 52V0z'
        : 'M0 52c180-30 310-25 480-5s320 30 480 5 310-30 480-5v53H0V52z'}
    />
  </Divider>
);

export default SectionDivider;
