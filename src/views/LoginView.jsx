import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Container, Typography, TextField, Button, Box, Alert, CircularProgress,
  IconButton, InputAdornment,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { loginUser } from '../store/authSlice.js';

const LoginView = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.auth);

  const [characterName, setCharacterName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const resultAction = await dispatch(loginUser({ character_name: characterName, password }));
    if (loginUser.fulfilled.match(resultAction)) {
      navigate('/');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Typography variant="h4" gutterBottom>Log in</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'grid', gap: 2 }}>
        <TextField
          label="Character name"
          value={characterName}
          onChange={(e) => setCharacterName(e.target.value)}
          required
          fullWidth
          autoComplete="username"
        />
        <TextField
          label="Password"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          fullWidth
          autoComplete="current-password"
          slotProps={{
            input: {
              endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label={showPassword ? 'hide password' : 'show password'}
                  onClick={() => setShowPassword((show) => !show)}
                  edge="end"
                  sx={{ color: 'primary.main' }}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}}
        />
        {status === 'failed' && error && <Alert severity="error">{error}</Alert>}
        <Button
          type="submit"
          variant="contained"
          disabled={status === 'loading'}
          sx={{ mt: 1 }}
        >
          {status === 'loading' ? <CircularProgress size={24} color="inherit" /> : 'Enter the wasteland'}
        </Button>
        <Typography variant="body2" color="text.secondary">
          No character yet? <RouterLink to="/register">Register</RouterLink>
        </Typography>
      </Box>
    </Container>
  );
};

export default LoginView;