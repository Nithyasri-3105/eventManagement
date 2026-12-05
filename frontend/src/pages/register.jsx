function Register() {
    


    return(
        <div>
        <form>
        <label htmlFor="name">Name:</label>
        <input type="text" placeholder="enter your name" id="name" 
        onChange={(e)=>console.log(e.target.value)}></input>
        <br/>

        <label htmlFor="email">Email:</label>
        <input type="text"  placeholder="enter your email" id="email" onChange={(e)=>console.log(e.target.value)}></input>
        <br/>

        <label htmlFor="age">Age:</label>
        <input type="text" placeholder="enter your age" id="age" onChange={(e)=>console.log(e.target.value)}></input>
        <br/>

        <label htmlFor="place">Place:</label>
        <input type="text" placeholder="enter your place" id="place" onChange={(e)=>console.log(e.target.value)}></input>
<br/>
<button type="submit">button</button>

        </form>
        </div>
    )
}

export default Register;