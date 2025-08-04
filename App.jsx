import { useRef, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'

// import './App.css'

function App() {
  let [error, setError] = useState('');
  let [inp, setInp] = useState([]);

  let Inp = useRef();






  function Add(e) {
    try {
      setError('')
      e.preventDefault();
      const data1 = Inp.current.value.trim();


      if (data1 === '') {
        throw new Error('Input must be filled')
      } else {
        setInp([...inp, data1]);
        Inp.current.value = '';
      }
    } catch (err) {
      setError(err.message)
      // console.log(err);
    }

    // console.log(inp);
  }



  function Delete(ind1) {
    // setInp(inp.filter((val, ind) => {
    //   return ind !== ind1
    // }))

    const del = inp.filter((val, ind) => ind !== ind1)
    setInp(del)

  }



  return (
    <>
      <nav className='navbar navbar-expand-sm bg-dark  fixed-top '>
        <div className='container justify-content-between '>
          <div className='nav-link fw-bold navbar-brand text-white '>Nav Bar</div>
          <div className='justify-content-end'>
            <ul className='navbar-nav'>
              <li className='nav-item'><a href="#" className='nav-link text-white me-3'>Home</a></li>
              <li className='nav-item'><a href="#" className='nav-link text-white me-3'>About</a></li>
              <li className='nav-item'><a href="#" className='nav-link text-white me-3'>Staffs</a></li>
              <li className='nav-item'><a href="#" className='nav-link text-white me-3'>Managers</a></li>

            </ul>
          </div>
        </div>

      </nav>
      <div style={{
        display: "flex",
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '30px'
      }}>
        <div style={{

          display: 'flex', justifyContent: 'center',
          alignItems: 'center'

        }}>
          <form action="" onSubmit={Add} className=' mt-5' >
            <input type="text" placeholder='whats on your duty' ref={Inp} style={{
              padding: '5px',
              borderRadius: '3px',
              width: "500px"
            }} />
            <button type='submit' className='btn btn-success  px-3 ms-2'>Add</button>

            <p style={{
              fontSize: "12px",
              color: "red",
              fontFamily: 'roboto san serif'
            }}>{error}</p>


            {
              inp.map((val, ind) => {
                return <div key={ind} className='mt-3' style={{
                  justifyContent: 'space-between',
                  display: "flex",
                  alignItems: 'center',
                  fontFamily: 'verdana'
                }}>
                  <p >{val}</p> <button onClick={() => { Delete(ind) }} className='btn btn-danger btn-sm px-3 ms-3'>del</button>
                </div>
              })
            }




          </form>
        </div>
      </div>


    </>
  )
}

export default App
