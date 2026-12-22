export function Event(){
    const info = ()=>{
            alert("201 secces !")
    }
    return (
        <div>
            nom :
            <input type="text" />
            <button onClick={info} >click</button>
        </div>
    )
}