import { Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

function Pagenotfount() {
  return (



    <div >
      < div className="row d-flex align-items-center justify-content-center" >
        <div className="col-6 mt-5  ms-5" >
          <h1 style={{ marginLeft: '200px', marginTop: '100px', fontWeight: 'bolder' }}>OOPS!</h1>
          <h1 style={{ marginLeft: '200px', fontWeight: 'bolder' }}>That Page Can't Be Found</h1>
          <p style={{ marginLeft: '200px', fontWeight: 'bolder' }}>Something Went Wrong, Go Back To Home Page Or You May Also Refresh The Page</p>
          <Link to='/' >
            <Button sx={{ backgroundColor: 'rgb(53,4,99)', marginLeft: '200px' }}
              variant="contained">Back To Home</Button>
          </Link>

        </div>
        <div className="col-6 " style={{
          marginLeft: '1700px', marginTop: '-300px'
        }}>
          < img
            src="https://i.postimg.cc/mDhZ9Bdk/pnff.png"
            alt="not found"
            style={{
              width: '500px',
              height: '500px',
              objectFit: 'cover'
            }}
          />
        </div>
      </div >
    </div >
  )
}

export default Pagenotfount
