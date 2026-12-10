import { Typography, Container, Button, Stack } from '@mui/material';

const HomeView = () => (
  <Container maxWidth="sm" sx={{ mt: 8 }}>
    <Stack spacing={2}>
      <Typography variant="h4">Undead World</Typography>
      <Typography variant="body1">
        The dead walk. You scavenge. That's the arrangement for now.
      </Typography>
      <Stack direction="row" spacing={2}>
        <Button variant="contained" component="a" href="/login">Log in</Button>
        <Button variant="outlined" component="a" href="/register">Register</Button>
      </Stack>
    </Stack>
  </Container>
);

export default HomeView;