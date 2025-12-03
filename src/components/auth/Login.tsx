import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import api from "../../api/api";

const Login = () => {
  const navigate = useNavigate();

  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const requestBody = {
        username: credentials.username,
        password: credentials.password,
      };

      const response = await api.post('auth/login', requestBody, {
        headers: { 'Content-Type': 'application/json' },
      });

      const { accessToken, refreshToken } = response.data;

      localStorage.setItem('token', accessToken);
      localStorage.setItem('refreshToken', refreshToken);

      navigate('/dashboard');

    } catch (error) {
      console.log(error);
      toast.error('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className='flex w-screen h-screen items-center justify-center bg-gray-200'>
        <div className='border p-10 rounded bg-white shadow-lg'>
            <h1 className='mb-3 text-xl font-bold'>Login</h1>
            <hr /><br />

            <form onSubmit={handleSubmit}>
              Username:
              <br />
              <input
                className="border-2 rounded px-2 py-1 mb-4"
                type="text"
                name="username"
                value={credentials.username}
                onChange={handleChange}
              />

              <br />
              Password:
              <br />
              <input
                className="border-2 rounded px-2 py-1 mb-4"
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
              />

              <br/><br/><hr />
              <button className='bg-green-500 w-full rounded py-1 px-2 mt-5' type="submit">
                Login
              </button>
            </form>
        </div>
    </div>
  );
};

export default Login;