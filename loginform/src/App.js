import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./Login/login.js";
import Signup from "./Signup/Signup.js";
import SuccessPage from "./Successpage/Successpage.js";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/success",
    element: <SuccessPage />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
