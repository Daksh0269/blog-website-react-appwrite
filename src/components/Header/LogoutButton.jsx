import React from 'react';
import { useDispatch } from 'react-redux';
import authService from '../../appwrite/Auth';
import { logout } from '../../Features/authSlice';
import Button from '../Button';

function LogoutButton(props) {
  const dispatch = useDispatch();

  const handleLogout = () => {
    authService.logout()
      .then(() => dispatch(logout()))
      .catch(() => console.log('Error in logging out'));
  };

  return (
    <Button
      onClick={handleLogout}
      {...props}
    >
      Logout
    </Button>
  );
}

export default LogoutButton;
