import React, { useState } from 'react';
function Toggle() {
  const [isRed, setIsRed] = useState(false);
  const changeColor = () => {
    document.body.style.backgroundColor=isRed ? 'white' : 'grey';
    setIsRed(!isRed);
  };
  return (
    <>
      <button onClick={changeColor}>Toggle Color</button>
    </>
  );
}

export default Toggle;
