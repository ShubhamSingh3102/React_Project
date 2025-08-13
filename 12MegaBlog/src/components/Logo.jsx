// import React from 'react'

// function Logo({width = '100px'}) {
//   return (
//     <div>Logo</div>
//   )
// }

// export default Logo
import React from 'react';
import logo from '../assets/logo.png'; 
function Logo({ width = '100px' }) {
  return (
    <div>
    <img 
      src={logo}  // Update this path
      // alt="Company Logo"
      style={{ width: width }}
    />
    </div>
  );
}

export default Logo;