import './Cards.css'
const Card=(props)=>{
    
return(
    <div className="card">
        <img src={props.img} ></img>
        <h1>{props.user} {props.age} </h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae magni, enim necessitatibus ullam saepe quam deleniti perferendis sapiente earum vitae distinctio quod ut deserunt molestiae. Qui enim labore veniam fugit.</p>
        <button>view Profile</button>
    
    </div>
);
}
export default Card;