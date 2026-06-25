import { Button } from "../components/Button"
import { RadioGroup } from "../components/RadioGroup"
import { TextField } from "../components/TextField"
import { useNavigate } from "react-router"


export const LandingView = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col justify-end h-full gap-2.5  px-space-5 py-space-10 ">

      
      <div className="space-y-3 mb-space-8 ">
        <h1 className="text-xl font-medium text-text-primary leading-tight">
          Welcome to PopX
        </h1>
        <p className="text-lg text-text-secondary leading-tight ">
          Lorem ipsum dolor sit amet,<br /> consectetur adipiscing elit.
        </p>
      </div>
      {/* <RadioGroup label={Gender} options={["male",]}/> */}
      <div className="space-y-3">
        <Button variant="primary" onClick={() => navigate('/register')}>Create Account</Button>
        <Button variant="secondary" onClick={() => navigate('/login')}>Already Registered? Login</Button>
      </div>
    </div>
  )
}
