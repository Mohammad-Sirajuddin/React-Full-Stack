import axios from "axios";


export async function SignUpUser(username:string,email:string,password:string) {
    const response = await axios.post("http://localhost:3000/signUp",{
        username : username,
        email: email,
        password : password
    });
    alert(response.data.message);
    return response.data
}

export async function SignInUser(email:string,password:string) {
    const response = await axios.post("http://localhost:3000/signIn",{
        email:email,
        password:password
    });
    localStorage.setItem("token",response.data.token);
    alert(response.data.message);
    return response.data
}

