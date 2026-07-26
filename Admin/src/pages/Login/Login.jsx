// import './login.css'
// import { useState } from "react"
// const URL = "http://localhost:5000/api/auth/login"
// import {useNavigate} from "react-router"
// import { useAuth } from '../../store/auth'
// import {toast } from 'react-toastify';

// const Login = () => {

//   const [user, setUser] = useState({
//     email:"",
//     password:""
//   });

//   const navigate = useNavigate();
//   const {storetokenInLS} = useAuth();

// const handleInput = (e) =>{
//   let name = e.target.name;
//   let value = e.target.value;

//   setUser({
//     ...user,
//     [name]: value,
//   });
// };

// const handleSubmit = async (e) =>{
//   e.preventDefault();
//   // alert(user)
  

//   try {
//     const response = await fetch(URL, {
//       method: "POST",
//       headers:{
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(user),
//     });

//     const res_data = await response.json();
//     console.log("login form", response);

//     if(response.ok){
//       toast.success("Login Sucessfully")

//     // store token in LS(res_data.token)
//     storetokenInLS(res_data.token);

//       setUser({
//         email:"",
//         password:""
//       });
//       navigate("/dashboard")
//     }
//     else{
//       toast.error(res_data.extraDetails ? res_data.extraDetails : res_data.message);
//     }
//   } 
//   catch (error) {
//     console.log(error);
//   }
// }

//   return (
//       <div className="login">
//           <form onSubmit={handleSubmit} autoComplete='off'>
//             <div>
//               <label>Email</label>
//               <br/>
//               <input 
//                 type="email"
//                 name="email"
//                 placeholder="Enter Your Email"
//                 id="email"
//                 required
//                 autoComplete="off"
//                 value={user.email}
//                 onChange={handleInput}
//               />
//             </div>
// <br/>
//             <div>
//               <label>Password</label>
//               <br/>
//               <input 
//                 type="password"
//                 name="password"
//                 placeholder="Enter password"
//                 id="password"
//                 required
//                 autoComplete="off"
//                 value={user.password}
//                 onChange={handleInput}
//               />
//             </div>
//              <br/>
//              <button type="submit" className='form_btn'>Login</button>
//           </form>
//         </div>
//   )
// }

// export default Login




import './login.css'
import { useState } from "react"
const URL = "http://localhost:5000/api/auth/login"
import { useNavigate } from "react-router"
import { useAuth } from '../../store/auth'
import { toast } from 'react-toastify';

const Login = () => {

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();
  const { storetokenInLS } = useAuth();

  const handleInput = (e) => {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      const res_data = await response.json();

      console.log("LOGIN RESPONSE:", res_data);

      if (response.ok) {

        // ✅ safety check
        if (typeof res_data.token !== "string") {
          toast.error("Invalid token received");
          return;
        }

        storetokenInLS(res_data.token);

        toast.success("Login Successfully");

        setUser({
          email: "",
          password: ""
        });

        navigate("/dashboard");

      } else {
        toast.error(res_data.message || "Login failed");
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="login">
      <form onSubmit={handleSubmit} autoComplete='off'>

        <div>
          <label>Email</label><br />
          <input
            type="email"
            name="email"
            required
            value={user.email}
            onChange={handleInput}
          />
        </div>

        <br />

        <div>
          <label>Password</label><br />
          <input
            type="password"
            name="password"
            required
            value={user.password}
            onChange={handleInput}
          />
        </div>

        <br />

        <button type="submit" className='form_btn'>Login</button>

      </form>
    </div>
  )
}

export default Login;