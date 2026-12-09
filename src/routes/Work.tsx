import React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import EmployerCards from '../components/mid-level/EmployerCards'
import ProjectCards from '../components/mid-level/ProjectCards'
import TechnologyGrid from '../components/mid-level/TechnologyGrid'

type Props = {}

const Work = (props: Props) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        p: 0,
        m: 0
      }}>
      <Typography variant='h2' align='center' sx={{
        my: 12
      }}>Explore My Work</Typography>
      <Box
        component='section'
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
        <Typography variant='h3' align='center' sx={{
          mt: 12
        }}>Featured Work</Typography>
        <ProjectCards />
      </Box>
      <Box
        component='section'
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
        <Typography variant='h3' align='center' sx={{
          mt: 12
        }}>Where I've Worked</Typography>
        <EmployerCards />
      </Box>
      <Box
        component='section'
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
        <Typography variant='h3' align='center' sx={{
          mt: 12
        }}>Technologies</Typography>
        <TechnologyGrid />
      </Box>
    </Box>
  );
}

export default Work