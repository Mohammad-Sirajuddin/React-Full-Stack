import { BrowserRouter, Route,  Routes } from "react-router-dom";
import { SignIn } from "../Pages/SignIn";
import { SignUp } from "../Pages/SignUp";
import { HomePage } from "../Pages/Home";

export function AppRouter(){
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/" element={<SignUp />} />
          <Route path="/home" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    );
}