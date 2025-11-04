import React from 'react'

function Footer() {
  return (
    <div>
      <div className="footer text-light" style={{ backgroundColor: 'rgb(53,4,99)' }}>
        <div className="row d-flex  text-center ">
          <div className="col "><ul className="list-unstyled mt-5">
            Contact Us    <br /><br />
            <li>uthra@gmail.com</li>
            <li>nighil1128@gmail.com</li>
            <li>www.resumegeneratorapp.com</li>
            <li>Phone: 906543223456</li>
          </ul></div>
          <div className="col"><ul className="list-unstyled mt-5">Support  <br /><br />
            <li>support.com</li>
            <li>resume-support.com</li></ul></div>
          <div className="col"><ul className="list-unstyled mt-5">About Us <br /><br />

            <li>About us </li>
            <li>Privecy Policy</li>
            <li>Terms and conditions</li>
            <li>FAQ</li>
          </ul></div>
          <p class="text-center mt-5">© 2025 ResumeBuilder. All rights reserved.</p>
          <p class="text-center">Designed and developed with love by the ResumeBuilder Team</p>
        </div>

      </div>

    </div >
  )
}

export default Footer
