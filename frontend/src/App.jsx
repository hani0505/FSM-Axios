// App.js
import UsersPage from "./components/UsersPage";
import { UserProvider } from './context/userContext';

export default function App() {
  return (
    <UserProvider>
      <UsersPage />
    </UserProvider>
  );
}