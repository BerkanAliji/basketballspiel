import './components/mvp.css'
import Team from './components/Team.jsx'
import History from "./components/History.jsx";
import {useState} from "react";



export default function App() {
    const [guestname, setguestname] = useState("wasps")
    const [homeName, setHomeName] = useState(0)
    const [guestPoints, setGuestPoints] = useState("eagles")
    const [homePoints, setHomePoints] = useState(0)

    const [history, setHistory] = useState (['Game starts']);

    const onAddHomePoints = (newPoints) => {
        setHomePoints(newPoints);
        if(newPoints >= 12){
            history.push("Home Wins");

        }
    }

    return (
        <>
            <h1>Basketball</h1>
            <section>
                <aside>
                    <Team
                        label="Home Team"
                        name={homeName}
                        setname={setHomeName}
                        value={homePoints}
                        setpoints={onAddHomePoints}/>
                </aside>

                <aside><History/></aside>

                <aside>
                    <Team
                        label="Guest Team"
                        name={guestname}
                        setname={setguestname}
                        value={guestPoints}
                        callback={setGuestPoints}/>
                </aside>
            </section>
        </>

    )
}
