import { createSignal } from "solid-js";
import shuffle from "../../assets/shuffle.svg";


const [getState, setState] = createSignal(false)

function Shuffle() {
    return (
        <button classList={{
            shuffle: true,
            on: getState(),
            off: !getState()
        }}
        onClick={(changeState)}>
            <img src={shuffle} alt="Shuffle"/>
        </button>
    )
}

function changeState() {
    setState(!getState())
}

export default Shuffle