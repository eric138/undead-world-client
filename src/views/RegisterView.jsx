import { Typography, Container } from '@mui/material';

const RegisterView = () => (
  <Container maxWidth="sm" sx={{ mt: 8 }}>
    <Typography variant="h4">Register</Typography>
    <Typography variant="body2" color="text.secondary">
      (Form arrives with the API-client step.)
    </Typography>
  </Container>
);

export default RegisterView;