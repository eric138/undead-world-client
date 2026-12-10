import { Typography, Container } from '@mui/material';

const LoginView = () => (
  <Container maxWidth="sm" sx={{ mt: 8 }}>
    <Typography variant="h4">Log in</Typography>
    <Typography variant="body2" color="text.secondary">
      (Form arrives with the API-client step.)
    </Typography>
  </Container>
);

export default LoginView;