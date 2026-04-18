import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import GlobalStyles from './styles/GlobalStyles'
import { ToastContainer } from 'react-toastify'
import { BrowserRouter, RouterProvider } from 'react-router-dom'
import AppProvider from './hooks'
import stripePromise from './config/stripeConfig'
import { Elements } from '@stripe/react-stripe-js'
import { ThemeProvider } from 'styled-components'
import { standardTheme } from './styles/themes/standard'
import { Router } from './routes'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={standardTheme}>
      <AppProvider>
        <GlobalStyles />
        <ToastContainer autoClose={2000} theme='colored'/>
        <Elements stripe={stripePromise}>
          <BrowserRouter>
            <Router />
          </BrowserRouter>
        </Elements>
      </AppProvider>
    </ThemeProvider>
  </StrictMode>,
)
