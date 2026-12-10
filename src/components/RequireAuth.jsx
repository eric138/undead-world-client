import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import { fetchMe } from '../store/authSlice.js';
import { getToken } from '../api/client.js';

const RequireAuth = ({ children }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (getToken() && !user) {
      dispatch(fetchMe());
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps — run once at mount

  if (!getToken()) {
    return <Navigate to='/login' replace />;
  }

  // Token exists but not yet proven — show spinner while fetchMe runs
  if (!user) {
    return (
      <Box sx={{ display: 'grid', placeItems: 'center', minHeight: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return children;
};

export default RequireAuth;