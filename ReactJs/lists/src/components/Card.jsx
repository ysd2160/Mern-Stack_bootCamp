import React from 'react'

const Card = (props) => {
  return (
   <div className="card border-1 border-black w-50 m-2 mx-auto" >
    <div className='mx-auto'>


  <img src={props.img} className="card-img-top " alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{props.name}</h5>
    <p className="card-text">{props.desc}</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
    </div>
</div>
  )
}

export default Card