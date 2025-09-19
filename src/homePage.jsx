import './homePage.css'
function Home(){
    return(
        <div className="main-div">
            <div className="container">
                <img className='image-logo' src='images/pen.png' alt='starting-logo'></img>
                <h1 className='header'>English game</h1>
                <p className='description'>Let's change how the world learn</p>
                <a className='startingButton' href='/Gstage1' >Play</a>
            </div>
        </div>
    )
}
export default Home;