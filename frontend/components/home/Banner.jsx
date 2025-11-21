/**
 * @name Hotel Room Booking System
  * @description Hotel Room Booking and Management System Software
 * @copyright ©2023 All rights reserved.
 * @version v0.0.1
 *
 */

import React from 'react';

function Banner({ children, title, subtitle }) {
  return (
    <div className='banner'>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {children}
    </div>
  );
}

export default Banner;
