/**
 * @name Hotel Room Booking System
  * @description Hotel Room Booking and Management System Software
 * @copyright ©2023 All rights reserved.
 * @version v0.0.1
 *
 */

import { notification } from 'antd';

const notificationWithIcon = (type, title, msg) => {
  notification[type]({
    message: title,
    description: msg
  });
};

export default notificationWithIcon;
