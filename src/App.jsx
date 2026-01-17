import './design/App.css'
import Navbar from './components/navbar'
import videoBg from './assets/YTDown.com_YouTube_Dental-Surgery-Surgeon-Measuring-Patient_Media_rRElb_73R10_001_1080p.mp4'

function App() {
  return (
    <>
      <video autoPlay muted loop className="video-background">
        <source src={videoBg} type="video/mp4" />
      </video>
      <Navbar />

      <div className="hero-section">
        <div className="container mt-5">
          <div className='card glass-card'>
            <div className='card-body p-4 text-center'>
              <h1 className='text-primary mb-2'>
                ¡Bienvenido!
              </h1>

              <p className='text-muted'>
                Porque tu sonrisa es nuestra prioridad
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de Servicios*/}
      <div className="services-section">
        <div className="container">
          <div className="content-section">
            <h2 className='text-primary mb-4'>Nuestros Servicios</h2>
            <div className='row'>
              <div className='col-md-6 mb-4'>
                <div className='service-card'>
                  <h4>Limpieza Dental</h4>
                  <p>Mantenimiento y cuidado profesional de tu sonrisa</p>
                </div>
              </div>
              <div className='col-md-6 mb-4'>
                <div className='service-card'>
                  <h4>Ortodoncia</h4>
                  <p>Alineamiento perfecto de tus dientes</p>
                </div>
              </div>
              <div className='col-md-6 mb-4'>
                <div className='service-card'>
                  <h4>Implantes</h4>
                  <p>Restauración dental de calidad</p>
                </div>
              </div>
              <div className='col-md-6 mb-4'>
                <div className='service-card'>
                  <h4>Blanqueamiento</h4>
                  <p>Sonrisa blanca y radiante</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
