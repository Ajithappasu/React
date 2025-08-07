import React from "react";
const Welcome = (props) =>{
    console.log(props)
    return <div>
        <h1> hello {props.name} for function comp</h1>
    
    </div>
}
export default Welcome