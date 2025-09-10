import  './header.css'

function Header() {

    
    


  return (
    <div>
      <div className="container man">
        <h1>LOGO</h1>
        <input type="text" />
        <nav>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Home</a></li>
            </ul>
        </nav>
        <div className="ota">
            <i className="fa-solid fa-bell"></i>
            <i className="fa-solid fa-comment"></i>
            <button>Wallet</button>
            <i className="fa-solid fa-circle-user"></i>
        </div>
      </div>
    </div>
  )
}

export default Header
