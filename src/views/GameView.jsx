import { Typography, Container, Button, Stack } from '@mui/material';
import { useSelector } from 'react-redux';
import { Link as RouterLink } from 'react-router-dom';

const GameView = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Stack spacing={2}>
        <Typography variant="h4">Undead World</Typography>
        {isAuthenticated ? (
          <>
            <Typography variant="body1">
              Welcome back, {user?.character_name}. The dead missed you.
            </Typography>
          </>
        ) : (
          <>
            <Typography variant="body1">
              The dead walk. You scavenge. That's the arrangement for now.
            </Typography>
            <Stack direction="row" spacing={2}>
              <Button variant="contained" component={RouterLink} to="/login">Log in</Button>
              <Button variant="outlined" component={RouterLink} to="/register">Register</Button>
            </Stack>
          </>
        )}
      </Stack>
    </Container>
  );
};

export default GameView;