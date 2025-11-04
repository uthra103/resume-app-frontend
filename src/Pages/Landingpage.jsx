import React from 'react'
import { Link } from 'react-router-dom'
import Button from '@mui/material/Button'
import './landingpage.css'
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Swal from 'sweetalert2'
import { FaStar, FaRegStarHalfStroke } from 'react-icons/fa6';


const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: 'rgb(53,4,99)',
  }),
}));
function Landingpage() {

  const Test1 = () => {
    Swal.fire({
      title: "Sandra Blake",
      text: "“Rescume made creating my first professional resume so simple! The templates are modern and HR-approved. I got my first interview within a week of using it.”",
      imageUrl: "https://img.freepik.com/premium-photo/face-portrait-manager-happy-black-woman-business-leader-employee-smile-startup-company_1034924-8566.jpg",
      imageWidth: 200,
      imageHeight: 200,
      imageAlt: "Custom image"
    });
  }
  const Test2 = () => {
    Swal.fire({
      title: "Orlene Smith",
      text: "“Rescume made the whole process stress-free. The ready-to-use examples and templates guided me step by step. I’d recommend it to all freshers and professionals alike.”",
      imageUrl: "https://files.idyllic.app/files/static/3971841",
      imageWidth: 200,
      imageHeight: 200,
      imageAlt: "Custom image"
    });
  }
  const Test3 = () => {
    Swal.fire({
      title: "Daniel Brown",
      text: "“The platform is super smooth to use. I created and downloaded my resume in less than 10 minutes! It really boosted my confidence during job applications.”",
      imageUrl: "https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg",
      imageWidth: 200,
      imageHeight: 200,
      imageAlt: "Custom image"
    });
  }
  const Test4 = () => {
    Swal.fire({
      title: "Oliva Miller",
      text: "“I had no idea how to start my resume, but Rescume made it effortless. Within minutes, I had a neat, job-ready CV to send to employers.”",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5Bw5SX949Z_gunvozbwmwYpyUCrQp5p0KzIl6XNXw-woXmY-k0tkd3_Fu-LsWvXg_j_M&usqp=CAU",
      imageWidth: 200,
      imageHeight: 200,
      imageAlt: "Custom image"
    });
  }
  const Test6 = () => {
    Swal.fire({
      title: "Robert Foxe",
      text: "“As someone who reviews hundreds of resumes, I can say Rescume designs stand out. They’re clean, structured, and highlight skills perfectly.”",
      imageUrl: "https://files.idyllic.app/files/static/4071323?width=256&optimizer=image",
      imageWidth: 200,
      imageHeight: 200,
      imageAlt: "Custom image"
    });
  }
  const Test5 = () => {
    Swal.fire({
      title: "Sophia Anderson",
      text: "“Rescume’s layout options are stylish yet professional. I could customize everything to match my creative profile — it’s the best resume builder I’ve tried.”",
      imageUrl: "https://img.freepik.com/premium-photo/corporate-business-woman-portrait-agency-business-woman-portrait-formal-suited-business-woman_71956-17108.jpg",
      imageWidth: 200,
      imageHeight: 200,
      imageAlt: "Custom image"
    });
  }

  return (
    <div>
      <section id='bg1'>
        <div className="row pt-5">
          <div class="col-6 col-md-4"></div>
          <div className="col-12 col-md-4 box py-5  mt-5 text-center">
            <h1 className='text-light'>Designed to get Hired</h1>
            <p className='text-light'>Your skills showcase what you can do, and your story reveals how you got there.
              Together, they shape the path to your next job and future success.</p>
            <Link to={'/resume-generator'}>
              <Button sx={{ backgroundColor: 'rgb(53,4,99)' }}
                variant="contained">Make Your Resume</Button>
            </Link>
          </div>
          <div className="col-6 col-md-4"></div>
        </div>
      </section >


      <section>
        <h1 className='text-center' style={{ color: 'rgb(53,4,99)' }}>Tools</h1>
        <Box sx={{ width: '100%' }}>
          <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
            <Grid size={6}>
              <Item className='p-5' style={{ color: 'rgb(53,4,99)' }}>
                <div className='box2 mx-5 p-5'>
                  <h4>Resume</h4>
                  <p>Create unlimited new resumes and easily edit them afterwards.</p>
                </div>

                <div className='box2 mx-5 p-5'>
                  <h4>Cover Letters</h4>
                  <p>Easily write professional cover letters.</p>
                </div>
                <div className='box2 mx-5 p-5'>
                  <h4>Jobs</h4>
                  <p className='pb-4'>Automatically receive new and relevant job postings.</p>
                </div>
              </Item>
            </Grid>
            <Grid size={6}>
              <Item className='p-5' style={{ color: 'rgb(53,4,99)' }}>
                <div className='box2 mx-5 p-5'>
                  <h4>Applications</h4>
                  <p>Effortlessly manage and track your job applications in an organized manner.</p>
                </div>

                <div className='box2 mx-5 p-5'>
                  <h4>Skill Builder</h4>
                  <p>Quickly add and organize your key skills to match your desired job roles.</p>
                </div>
                <div className='box2 mx-5 p-5'>
                  <h4>Interview Prep</h4>
                  <p>Get personalized interview questions and tips based on your resume and target job.</p>
                </div>
              </Item>
            </Grid>

          </Grid>
        </Box>
      </section >



      {/* testimonial */}

      <section >
        <h1 style={{ color: 'rgb(53,4,99)', textAlign: 'center' }}>Testimony</h1>
        <Box sx={{ flexGrow: 1 }}>
          <Grid container spacing={2} columns={24}>
            <Grid size={8}>
              <Item>
                <div style={{ color: 'rgb(53,4,99)' }}>
                  <img style={{ height: '200px', width: '200px' }} src="https://img.freepik.com/premium-photo/face-portrait-manager-happy-black-woman-business-leader-employee-smile-startup-company_1034924-8566.jpg" alt="" />
                  <h2 >Sandra Blake</h2>
                  <p style={{ fontSize: '20px' }}><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></p>
                  <Button onClick={Test1} variant="text" style={{ color: 'rgb(53,4,99)' }}>Review</Button>
                </div>
              </Item>
            </Grid>
            <Grid container size={16}>
              <Grid size={12}>
                <Item>
                  <div style={{ color: 'rgb(53,4,99)' }}>
                    <img style={{ height: '200px', width: '200px' }} src="https://files.idyllic.app/files/static/3971841" alt="" />
                    <h2 >Orlene Smith</h2>
                    <p style={{ fontSize: '20px' }}><FaStar /><FaStar /><FaStar /><FaStar /></p>
                    <Button onClick={Test2} variant="text" style={{ color: 'rgb(53,4,99)' }}>Review</Button>
                  </div>
                </Item>
              </Grid>
              <Grid size={12}>
                <Item>
                  <div style={{ color: 'rgb(53,4,99)' }}>
                    <img style={{ height: '200px', width: '200px' }} src="https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg" alt="" />
                    <h2 >Daniel Brown</h2>
                    <p style={{ fontSize: '20px' }}><FaStar /><FaStar /><FaStar /><FaStar /><FaRegStarHalfStroke /></p>
                    <Button onClick={Test3} variant="text" style={{ color: 'rgb(53,4,99)' }}>Review</Button>
                  </div>
                </Item>
              </Grid>
            </Grid>
            <Grid size={8}>
              <Item>
                <div style={{ color: 'rgb(53,4,99)' }}>
                  <img style={{ height: '200px', width: '200px' }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5Bw5SX949Z_gunvozbwmwYpyUCrQp5p0KzIl6XNXw-woXmY-k0tkd3_Fu-LsWvXg_j_M&usqp=CAU" alt="" />
                  <h2 >Oliva Miller</h2>
                  <p style={{ fontSize: '20px' }}><FaStar /><FaStar /><FaStar /><FaStar /></p>
                  <Button onClick={Test4} variant="text" style={{ color: 'rgb(53,4,99)' }}>Review</Button>
                </div>
              </Item>
            </Grid>
            <Grid container columns={12} size={16}>
              <Grid size={6}>
                <Item>
                  <div style={{ color: 'rgb(53,4,99)' }}>
                    <img style={{ height: '200px', width: '200px' }} src="https://img.freepik.com/premium-photo/corporate-business-woman-portrait-agency-business-woman-portrait-formal-suited-business-woman_71956-17108.jpg" alt="" />
                    <h2 >Sophia Anderson</h2>
                    <p style={{ fontSize: '20px' }}><FaStar /><FaStar /><FaStar /><FaRegStarHalfStroke /></p>
                    <Button onClick={Test5} variant="text" style={{ color: 'rgb(53,4,99)' }}>Review</Button>
                  </div>
                </Item>
              </Grid>
              <Grid size={6}>
                <Item>
                  <div style={{ color: 'rgb(53,4,99)' }}>
                    <img style={{ height: '200px', width: '200px' }} src="https://files.idyllic.app/files/static/4071323?width=256&optimizer=image" alt="" />
                    <h2 >Robert Fox</h2>
                    <p style={{ fontSize: '20px' }}><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></p>
                    <Button onClick={Test6} variant="text" style={{ color: 'rgb(53,4,99)' }}>Review</Button>
                  </div>
                </Item>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </section>

    </div >
  )
}

export default Landingpage