
import "./style.css"

const Image = () => {
  return (
    <div>
        <img class="Img"
         src="https://i.pinimg.com/1200x/62/d9/f7/62d9f78be67e18710d1c97e683cb3b4b.jpg" alt="Image" />
        <div className="content">
        <div className="text">
            <h1>Let's PLAY</h1>
        </div>
        <div className="button">
            <button className="btn">Click to Launch</button>
        </div>
        <div className="extra">
            <img className="img2" src="https://i.pinimg.com/736x/0b/94/c3/0b94c33e96b42caa419091e09c53131d.jpg" alt="Extra Image" />
        </div>
        </div>
    </div>
  )
}

export default Image