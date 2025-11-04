
import Steps from '../Components/Steps'
import Preview from '../Components/Preview'
import React, { useState } from 'react'
function Form() {


  const [userInput, setuserInput] = useState({
    personalDetails: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phone: "",
      github: "",
      linkedIn: "",
      portfolio: "",
    },
    education: {
      course: "",
      college: "",
      university: "",
      year: ""
    },
    experience: {
      job: "",
      company: "",
      location: "",
      duration: ""
    },
    skills: [],
    summary: ""

  })





  const [finish, setFinish] = useState(false)
  const [resumeId, setResumeId] = useState("")

  return (
    <div>
      <div className="row p-5">
        {
          finish ? < div className="row">
            <div className="col-3"></div>
            <div className="col-8">
              <Preview userInput={userInput} setuserInput={setuserInput} finish={finish} resumeId={resumeId} />
            </div>
            <div className="col-1"></div>
          </div> :

            <div className="row p-5 ">
              <div className="col-5">
                <Steps setResumeId={setResumeId} userInput={userInput} setuserInput={setuserInput} setFinish={setFinish} />
              </div>
              <div className="col-5">
                <Preview userInput={userInput} />
              </div>
              <div className="col-2"></div>
            </div>}
      </div >
    </div >
  )
}

export default Form