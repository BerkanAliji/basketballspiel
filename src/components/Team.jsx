import {useState} from "react";


export default function basketballef({label}) {
    const [guestname, setguestname] = useState("")

    const [points, setPoints] = useState(0)

    function onClickButtonEvent() {


    const value = Math.random() > 0.5 ? Math.floor(Math.random() * 3) + 1: 0;
        setPoints(points + value);
    }
return (
    <div>
    <label>{label}</label>
    <input type="text" value={guestname}
    onChange = {e => {setguestname(e.target.value)}} />
    <label>Points</label>
    <input type="button" value="Throw"
    onClick={() => onClickButtonEvent()}/>

        <input type="number" value={points} readOnly/>

    </div>
 )
}