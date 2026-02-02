import React from 'react'
import { motion } from 'motion/react'
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const Login = () => {

    const {setShowLogin, axios, setToken, navigate} = useAppContext()

    const [state, setState] = React.useState("login");
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");

    const onSubmitHandler = async (event)=>{
        try {
            event.preventDefault();
            const {data} = await axios.post(`/api/user/${state}`, {name, email, password})

            if (data.success) {
                navigate('/')
                setToken(data.token)
                localStorage.setItem('token', data.token)
                setShowLogin(false)
            }else{
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
        
    }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={()=> setShowLogin(false)}
      className="fixed inset-0 z-100 flex items-center justify-center bg-gradient-to-br from-black/70 via-black/50 to-black/40 px-4 text-sm text-gray-600"
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-[0_30px_120px_rgba(15,23,42,0.35)]"
        onClick={(e)=>e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr]">
          <div className="hidden md:flex flex-col justify-between p-10 text-white bg-[radial-gradient(circle_at_top,_#3B82F6,_#1E40AF_60%,_#0F172A)]">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/70">CarRental</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight">
                {state === 'login' ? 'Welcome back.' : 'Create your account.'}
              </h2>
              <p className="mt-3 text-sm text-white/80">
                {state === 'login'
                  ? 'Sign in to manage your bookings, track vehicles, and access exclusive offers.'
                  : 'Join the marketplace and unlock premium cars, flexible pick-ups, and verified hosts.'}
              </p>
            </div>
            <div className="mt-10 flex gap-4">
              <div className="rounded-2xl bg-white/10 px-4 py-3">
                <p className="text-lg font-semibold">4.9★</p>
                <p className="text-xs text-white/70">2k reviews</p>
              </div>
              <div className="rounded-2xl bg-white/10 px-4 py-3">
                <p className="text-lg font-semibold">120+</p>
                <p className="text-xs text-white/70">Luxury cars</p>
              </div>
            </div>
          </div>

          <form onSubmit={onSubmitHandler} className="flex flex-col gap-5 p-8 sm:p-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gray-400">Account</p>
                <h3 className="text-2xl font-semibold text-gray-900">
                  {state === "login" ? "Login to your account" : "Create a new account"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowLogin(false)}
                className="text-gray-400 hover:text-gray-600 transition"
                aria-label="Close login dialog"
              >
                ✕
              </button>
            </div>

            <div className="flex rounded-full bg-gray-100 p-1 text-xs font-medium text-gray-500">
              {['login', 'register'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setState(tab)}
                  className={`flex-1 rounded-full px-4 py-2 transition ${
                    state === tab
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'hover:text-gray-800'
                  }`}
                >
                  {tab === 'login' ? 'Login' : 'Sign up'}
                </button>
              ))}
            </div>

            {state === "register" && (
              <label className="text-sm text-gray-600">
                Full Name
                <input
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  placeholder="Jane Cooper"
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 outline-primary"
                  type="text"
                  required
                />
              </label>
            )}
            <label className="text-sm text-gray-600">
              Email
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 outline-primary"
                type="email"
                required
              />
            </label>
            <label className="text-sm text-gray-600">
              Password
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                placeholder="••••••••"
                className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 outline-primary"
                type="password"
                required
              />
            </label>

            <button className="mt-2 w-full rounded-xl bg-primary py-3 text-white shadow-lg shadow-blue-500/30 transition hover:bg-primary-dull">
              {state === "register" ? "Create Account" : "Login"}
            </button>

            <p className="text-center text-xs text-gray-400">
              {state === "register" ? "Already have an account?" : "New to CarRental?"}{' '}
              <button
                type="button"
                onClick={() => setState(state === 'register' ? 'login' : 'register')}
                className="text-primary hover:text-primary-dull"
              >
                {state === "register" ? "Login" : "Create an account"}
              </button>
            </p>
          </form>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Login
