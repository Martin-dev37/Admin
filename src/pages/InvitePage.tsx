import { useParams, Navigate } from 'react-router-dom';

export default function InvitePage() {
  const { token } = useParams();
  
  // Redirect to signup with invite token stored
  if (token) {
    sessionStorage.setItem('invite_token', token);
  }
  
  return <Navigate to="/login" replace />;
}
